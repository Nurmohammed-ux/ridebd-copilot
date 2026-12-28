import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { handleAuthRequest } from "./auth.js";

const distDirectory = resolve("dist");
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

const server = createServer(async (request, response) => {
  try {
    if (await handleAuthRequest(request, response)) return;
    if (request.method !== "GET" && request.method !== "HEAD") {
      response.writeHead(405, { Allow: "GET, HEAD" });
      response.end();
      return;
    }

    const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
    const decodedPath = decodeURIComponent(url.pathname);
    const resolvedPath = resolve(distDirectory, `.${decodedPath}`);
    if (resolvedPath !== distDirectory && !resolvedPath.startsWith(`${distDirectory}${sep}`)) {
      response.writeHead(403);
      response.end();
      return;
    }

    let filePath = resolvedPath;
    try {
      const fileInfo = await stat(filePath);
      if (fileInfo.isDirectory()) filePath = resolve(filePath, "index.html");
    } catch {
      if (extname(decodedPath)) {
        response.writeHead(404);
        response.end();
        return;
      }
      filePath = resolve(distDirectory, "index.html");
    }

    const content = await readFile(filePath);
    response.writeHead(200, {
      "Cache-Control": filePath.includes(`${sep}assets${sep}`) ? "public, max-age=31536000, immutable" : "no-cache",
      "Content-Length": content.length,
      "Content-Type": mimeTypes[extname(filePath)] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
    });
    response.end(request.method === "HEAD" ? undefined : content);
  } catch (error) {
    console.error("RideBD server request failed:", error);
    if (!response.headersSent) response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("The RideBD server could not complete this request.");
  }
});

const port = Number(process.env.PORT || 4173);
server.listen(port, "0.0.0.0", () => {
  console.log(`RideBD server listening on port ${port}`);
});
