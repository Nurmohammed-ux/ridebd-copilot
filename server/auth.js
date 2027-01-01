import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { promisify } from "node:util";

const scrypt = promisify(scryptCallback);
const sessionCookie = "ridebd_session";
const sessionLifetimeSeconds = 60 * 60 * 24 * 14;
const maxRequestBytes = 16 * 1024;
const rateLimitWindowMs = 15 * 60 * 1000;
const rateLimitMaxRequests = 12;
const rateLimits = new Map();
const dataDirectory = resolve(process.env.RIDEB_DATA_DIR || "data");

mkdirSync(dataDirectory, { recursive: true });

const database = new DatabaseSync(resolve(dataDirectory, "ridebd.sqlite"));
database.exec(`
  PRAGMA foreign_keys = ON;
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash BLOB NOT NULL,
    password_salt BLOB NOT NULL,
    created_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS sessions_expiry ON sessions(expires_at);
  CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
    email TEXT PRIMARY KEY,
    subscribed_at INTEGER NOT NULL
  );
`);

const findUserByEmail = database.prepare(
  "SELECT id, name, email, password_hash, password_salt FROM users WHERE email = ?",
);
const insertUser = database.prepare(
  "INSERT INTO users (name, email, password_hash, password_salt, created_at) VALUES (?, ?, ?, ?, ?)",
);
const insertSession = database.prepare(
  "INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)",
);
const findSessionUser = database.prepare(`
  SELECT users.id, users.name, users.email
  FROM sessions
  JOIN users ON users.id = sessions.user_id
  WHERE sessions.token_hash = ? AND sessions.expires_at > ?
`);
const deleteSession = database.prepare("DELETE FROM sessions WHERE token_hash = ?");
const saveNewsletterSubscription = database.prepare(`
  INSERT INTO newsletter_subscriptions (email, subscribed_at)
  VALUES (?, ?)
  ON CONFLICT(email) DO UPDATE SET subscribed_at = excluded.subscribed_at
`);

function respond(response, status, payload, headers = {}) {
  response.writeHead(status, {
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
    ...headers,
  });
  response.end(JSON.stringify(payload));
}

function hashToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

function getCookie(request, name) {
  const cookies = request.headers.cookie?.split(";") || [];
  const value = cookies.map((cookie) => cookie.trim()).find((cookie) => cookie.startsWith(`${name}=`));
  return value ? value.slice(name.length + 1) : "";
}

function setSessionCookie(response, token) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  response.setHeader(
    "Set-Cookie",
    `${sessionCookie}=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${sessionLifetimeSeconds}${secure}`,
  );
}

function clearSessionCookie(response) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  response.setHeader(
    "Set-Cookie",
    `${sessionCookie}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${secure}`,
  );
}

async function readJson(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxRequestBytes) {
      const error = new Error("Request body is too large.");
      error.statusCode = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    const error = new Error("Request body must be valid JSON.");
    error.statusCode = 400;
    throw error;
  }
}

function isSameOrigin(request) {
  const origin = request.headers.origin;
  return !origin || new URL(origin).host === request.headers.host;
}

function checkRateLimit(request, response) {
  const now = Date.now();
  const key = request.socket.remoteAddress || "unknown";
  const current = rateLimits.get(key);
  if (!current || current.resetAt <= now) {
    rateLimits.set(key, { count: 1, resetAt: now + rateLimitWindowMs });
    return false;
  }
  current.count += 1;
  if (current.count <= rateLimitMaxRequests) return false;
  response.setHeader("Retry-After", String(Math.ceil((current.resetAt - now) / 1000)));
  respond(response, 429, { error: "Too many attempts. Please wait a little and try again." });
  return true;
}

async function createSession(response, userId) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = Date.now() + sessionLifetimeSeconds * 1000;
  database.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(Date.now());
  insertSession.run(hashToken(token), userId, expiresAt);
  setSessionCookie(response, token);
}

function getSessionUser(request) {
  const token = getCookie(request, sessionCookie);
  if (!token) return null;
  return findSessionUser.get(hashToken(token), Date.now()) || null;
}

async function handleRegister(request, response) {
  const body = await readJson(request);
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (name.length < 1 || name.length > 80) {
    respond(response, 400, { error: "Enter a name between 1 and 80 characters." });
    return;
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    respond(response, 400, { error: "Enter a valid email address." });
    return;
  }
  if (password.length < 8 || password.length > 128) {
    respond(response, 400, { error: "Password must be between 8 and 128 characters." });
    return;
  }

  const salt = randomBytes(16);
  const passwordHash = await scrypt(password, salt, 64);
  let result;
  try {
    result = insertUser.run(name, email, passwordHash, salt, Date.now());
  } catch (error) {
    if (error.errcode === 2067 || error.message.includes("UNIQUE constraint failed: users.email")) {
      respond(response, 400, { error: "Could not create an account with those details. Check your information and try again." });
      return;
    }
    throw error;
  }
  await createSession(response, Number(result.lastInsertRowid));
  respond(response, 201, { user: { id: Number(result.lastInsertRowid), name, email } });
}

async function handleLogin(request, response) {
  const body = await readJson(request);
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!email || email.length > 254 || !password || password.length > 128) {
    respond(response, 401, { error: "Email or password is incorrect." });
    return;
  }

  const user = findUserByEmail.get(email);
  const salt = user?.password_salt || Buffer.alloc(16);
  const storedHash = user?.password_hash || Buffer.alloc(64);
  const candidateHash = await scrypt(password, salt, 64);
  if (!user || !timingSafeEqual(storedHash, candidateHash)) {
    respond(response, 401, { error: "Email or password is incorrect." });
    return;
  }

  await createSession(response, user.id);
  respond(response, 200, { user: { id: user.id, name: user.name, email: user.email } });
}

async function handleNewsletterSubscription(request, response) {
  if (request.method !== "POST") {
    respond(response, 405, { error: "Method not allowed." }, { Allow: "POST" });
    return;
  }
  if (!isSameOrigin(request)) {
    respond(response, 403, { error: "This request was not allowed." });
    return;
  }
  if (checkRateLimit(request, response)) return;

  const body = await readJson(request);
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    respond(response, 400, { error: "Enter a valid email address." });
    return;
  }

  saveNewsletterSubscription.run(email, Date.now());
  respond(response, 200, { ok: true });
}

export async function handleAuthRequest(request, response) {
  let pathname;
  try {
    pathname = new URL(request.url, `http://${request.headers.host || "localhost"}`).pathname;
  } catch {
    respond(response, 400, { error: "Invalid request URL." });
    return true;
  }
  if (pathname === "/api/newsletter") {
    try {
      await handleNewsletterSubscription(request, response);
    } catch (error) {
      if (error.statusCode) {
        respond(response, error.statusCode, { error: error.message });
        return true;
      }
      console.error("RideBD newsletter signup failed:", error);
      respond(response, 500, { error: "Newsletter signup is temporarily unavailable. Please try again." });
    }
    return true;
  }
  if (!pathname.startsWith("/api/auth/")) return false;

  try {
    if (!isSameOrigin(request)) {
      respond(response, 403, { error: "This request was not allowed." });
      return true;
    }
    if (request.method === "GET" && pathname === "/api/auth/session") {
      respond(response, 200, { user: getSessionUser(request) });
      return true;
    }
    if (request.method === "POST" && (pathname === "/api/auth/register" || pathname === "/api/auth/login")) {
      if (checkRateLimit(request, response)) return true;
      if (pathname === "/api/auth/register") await handleRegister(request, response);
      else await handleLogin(request, response);
      return true;
    }
    if (request.method === "POST" && pathname === "/api/auth/logout") {
      const token = getCookie(request, sessionCookie);
      if (token) deleteSession.run(hashToken(token));
      clearSessionCookie(response);
      respond(response, 200, { ok: true });
      return true;
    }
    respond(response, 404, { error: "Authentication endpoint not found." });
    return true;
  } catch (error) {
    if (error.statusCode) {
      respond(response, error.statusCode, { error: error.message });
      return true;
    }
    console.error("RideBD authentication request failed:", error);
    respond(response, 500, { error: "Authentication is temporarily unavailable. Please try again." });
    return true;
  }
}
