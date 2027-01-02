import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownUp,
  ArrowRight,
  ArrowUpRight,
  Bike,
  Bookmark,
  CalendarDays,
  Check,
  ChevronDown,
  CircleHelp,
  ClipboardCheck,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Facebook,
  Heart,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Pause,
  Phone,
  FileText,
  Flag,
  Play,
  Plus,
  Quote,
  Scale,
  Search,
  ShieldCheck,
  UserRound,
  SlidersHorizontal,
  Youtube,
  X,
} from "lucide-react";
import { CheckoutPage, ReservationPage } from "./TransactionPages";

const heroImages = [
  "https://images.unsplash.com/photo-1709139332444-444ef6eb24d2?auto=format&fit=crop&w=1800&q=85",
  "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1800&q=85",
  "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=1800&q=85",
  "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1800&q=85",
];

const bikes = [
  {
    id: 1,
    title: "Yamaha FZ-S V3",
    year: 2022,
    cc: 149,
    mileage: "12,400 km",
    price: 265000,
    location: "Dhanmondi, Dhaka",
    condition: "Excellent",
    seller: "Rahim A.",
    sellerType: "Private seller",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=85",
    brand: "Yamaha",
  },
  {
    id: 2,
    title: "Honda X-Blade",
    year: 2021,
    cc: 160,
    mileage: "18,200 km",
    price: 218000,
    location: "Uttara, Dhaka",
    condition: "Very good",
    seller: "Nusrat K.",
    sellerType: "Private seller",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=85",
    brand: "Honda",
  },
  {
    id: 3,
    title: "Suzuki Gixxer SF",
    year: 2023,
    cc: 155,
    mileage: "7,800 km",
    price: 298000,
    location: "Panchlaish, Chattogram",
    condition: "Excellent",
    seller: "Arif H.",
    sellerType: "Dealer",
    image:
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1000&q=85",
    brand: "Suzuki",
  },
  {
    id: 4,
    title: "Bajaj Pulsar NS160",
    year: 2020,
    cc: 160,
    mileage: "24,500 km",
    price: 185000,
    location: "Khilgaon, Dhaka",
    condition: "Good",
    seller: "Tanvir R.",
    sellerType: "Private seller",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=85",
    brand: "Bajaj",
  },
  {
    id: 5,
    title: "Honda CB Hornet 160R",
    year: 2022,
    cc: 162,
    mileage: "14,100 km",
    price: 252000,
    location: "Sylhet Sadar, Sylhet",
    condition: "Very good",
    seller: "Sadia M.",
    sellerType: "Private seller",
    image:
      "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=1000&q=85",
    brand: "Honda",
  },
  {
    id: 6,
    title: "TVS Apache RTR 160 4V",
    year: 2021,
    cc: 160,
    mileage: "16,600 km",
    price: 205000,
    location: "Rajshahi, Rajshahi",
    condition: "Good",
    seller: "Mahin S.",
    sellerType: "Dealer",
    image:
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1000&q=85",
    brand: "TVS",
  },
  {
    id: 7,
    title: "Yamaha R15 V3",
    year: 2020,
    cc: 155,
    mileage: "21,300 km",
    price: 285000,
    location: "Mirpur, Dhaka",
    condition: "Very good",
    seller: "Fahim T.",
    sellerType: "Private seller",
    image:
      "https://images.unsplash.com/photo-1709139332444-444ef6eb24d2?auto=format&fit=crop&w=1000&q=85",
    brand: "Yamaha",
  },
  {
    id: 8,
    title: "Honda CBR 150R",
    year: 2022,
    cc: 149,
    mileage: "9,600 km",
    price: 365000,
    location: "Bashundhara, Dhaka",
    condition: "Excellent",
    seller: "Rafi N.",
    sellerType: "Private seller",
    image:
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1000&q=85",
    brand: "Honda",
  },
  {
    id: 9,
    title: "Suzuki Gixxer 250",
    year: 2021,
    cc: 249,
    mileage: "19,800 km",
    price: 340000,
    location: "Khulshi, Chattogram",
    condition: "Very good",
    seller: "Sakib D.",
    sellerType: "Private seller",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=85",
    brand: "Suzuki",
  },
  {
    id: 10,
    title: "Bajaj Discover 125",
    year: 2019,
    cc: 125,
    mileage: "31,500 km",
    price: 112000,
    location: "Sonadanga, Khulna",
    condition: "Good",
    seller: "Nayeem B.",
    sellerType: "Private seller",
    image:
      "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=1000&q=85",
    brand: "Bajaj",
  },
  {
    id: 11,
    title: "TVS Apache RTR 200 4V",
    year: 2022,
    cc: 197,
    mileage: "11,200 km",
    price: 275000,
    location: "Halishahar, Chattogram",
    condition: "Excellent",
    seller: "Rashed P.",
    sellerType: "Dealer",
    image:
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1000&q=85",
    brand: "TVS",
  },
  {
    id: 12,
    title: "Hero Xtreme 160R",
    year: 2023,
    cc: 163,
    mileage: "6,400 km",
    price: 230000,
    location: "Tongi, Gazipur",
    condition: "Excellent",
    seller: "Adnan J.",
    sellerType: "Private seller",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=85",
    brand: "Hero",
  },
];

const brands = ["All bikes", "Yamaha", "Honda", "Suzuki", "Bajaj", "TVS", "Hero"];
const RESULTS_PAGE_SIZE = 6;
const AUTH_REQUIRED_PAGES = new Set(["detail", "inspection", "reservation", "checkout"]);

function isValidBangladeshPhone(value) {
  const normalized = value.replace(/[\s-]/g, "");
  return /^(?:\+?88)?01[3-9]\d{8}$/.test(normalized);
}

function formatPrice(value) {
  return `৳${new Intl.NumberFormat("en-BD").format(value)}`;
}

function Logo({ onClick }) {
  return (
    <a href="/" onClick={onClick} className="flex items-center gap-2.5" aria-label="RideBD home">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
        <Bike size={23} strokeWidth={2.2} />
      </span>
      <span className="text-[21px] font-extrabold tracking-[-0.06em] text-brand-ink">
        Ride<span className="text-brand">BD</span>
      </span>
    </a>
  );
}

function ListingCard({ bike, isFavorite, onFavorite, onOpen, language, onCompare, isCompared }) {
  const isBangla = language === "bn";

  return (
    <article className="group overflow-hidden rounded-2xl border border-brand-line bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-soft">
      <button
        className="listing-photo relative block h-[290px] w-full overflow-hidden text-left sm:h-[270px]"
        onClick={() => onOpen(bike)}
        aria-label={isBangla ? `${bike.title} বিস্তারিত দেখুন` : `View ${bike.title}`}
      >
        <img
          src={bike.image}
          alt={isBangla ? `${bike.title} ব্যবহৃত মোটরসাইকেল` : `${bike.title} used motorcycle`}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]"
          loading="lazy"
        />
        <span className="absolute bottom-3 right-3 rounded-md bg-black/55 px-2 py-1 text-[10px] font-medium text-white">
          {isBangla ? "বিজ্ঞাপনের প্রিভিউ" : "Listing preview"}
        </span>
      </button>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <button onClick={() => onOpen(bike)} className="text-left">
            <h3 className="font-bold tracking-[-0.02em] text-brand-ink">{bike.title}</h3>
            <p className="mt-1 text-xs text-brand-muted">{bike.year} · {bike.cc} cc · {bike.mileage}</p>
          </button>
          <button
            type="button"
            onClick={() => onFavorite(bike.id)}
            aria-label={isFavorite ? (isBangla ? "সংরক্ষিত তালিকা থেকে সরান" : "Remove from saved bikes") : (isBangla ? "বাইক সংরক্ষণ করুন" : "Save bike")}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition ${
              isFavorite
                ? "border-brand bg-brand-canvas text-brand"
                : "border-brand-line text-brand-muted hover:border-brand hover:text-brand"
            }`}
          >
            <Heart size={17} fill={isFavorite ? "currentColor" : "none"} />
          </button>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-brand-line pt-3">
          <span className="text-lg font-extrabold tracking-[-0.04em] text-brand-ink">{formatPrice(bike.price)}</span>
          <span className="inline-flex items-center gap-1 text-[11px] text-brand-muted">
            <MapPin size={13} /> {bike.location.split(",")[0]}
          </span>
        </div>
        <p className="mt-1 text-[11px] text-brand-muted">{isBangla ? "বিক্রেতার ধরন:" : "Seller type:"} {bike.sellerType}</p>
        <div className="mt-3 flex gap-2">
          <button
            onClick={() => onOpen(bike)}
            className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-brand-line py-2 text-sm font-semibold text-brand hover:border-brand hover:bg-[#F4F8F6]"
          >
            {isBangla ? "বিস্তারিত দেখুন" : "View details"} <ArrowUpRight size={15} />
          </button>
          {onCompare && (
            <button
              type="button"
              onClick={() => onCompare(bike.id)}
              aria-pressed={Boolean(isCompared)}
              className={`flex min-h-11 items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition ${
                isCompared ? "border-brand bg-[#EEF5F1] text-brand" : "border-brand-line text-brand-muted hover:border-brand hover:text-brand"
              }`}
            >
              <Scale size={14} /> {isCompared ? (isBangla ? "নির্বাচিত" : "Added") : (isBangla ? "তুলনা" : "Compare")}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function Modal({ children, onClose, title, size = "max-w-xl" }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#10201e]/55 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`max-h-[90vh] w-full ${size} overflow-y-auto rounded-2xl bg-white shadow-2xl`}
      >
        {children}
      </section>
    </div>
  );
}

function AuthPage({ onBrowse, onSignedIn }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [consented, setConsented] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [policy, setPolicy] = useState("");

  const submitCredentials = async (event) => {
    event.preventDefault();
    if (mode === "register" && !name.trim()) {
      setError("Enter your name to create an account.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Use a password with at least 8 characters.");
      return;
    }
    if (mode === "register" && !consented) {
      setError("Please agree to the Terms and Privacy Policy to continue.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const response = await fetch(`/api/auth/${mode === "register" ? "register" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(
          mode === "register"
            ? { name: name.trim(), email: email.trim(), password }
            : { email: email.trim(), password },
        ),
      });
      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error("Authentication is temporarily unavailable. Please try again.");
      }
      if (!response.ok) throw new Error(result.error || "Authentication failed. Please try again.");
      onSignedIn(result.user);
    } catch (requestError) {
      setError(requestError instanceof Error && requestError.message !== "Failed to fetch"
        ? requestError.message
        : "Unable to reach RideBD authentication. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const authInputClass = "input input-bordered h-12 w-full border-brand-line bg-white text-sm text-brand-ink placeholder:text-brand-muted";

  return (
    <main data-theme="ridebd" className="min-h-screen bg-brand-canvas">
      <div className="grid min-h-screen lg:grid-cols-2">
        <section className="flex min-h-screen flex-col bg-brand-canvas px-5 py-5 sm:px-8 sm:py-7 lg:px-12 xl:px-20">
          <div className="flex items-center justify-between">
            <Logo onClick={(event) => { event.preventDefault(); onBrowse(); }} />
            <button type="button" onClick={onBrowse} className="min-h-11 rounded-lg px-3 text-sm font-semibold text-brand-muted hover:bg-white hover:text-brand">
              Browse bikes
            </button>
          </div>

          <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-9">
            <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">Welcome to RideBD</p>
                <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.045em] sm:text-[34px]">
                  {mode === "login" ? "Good to see you again." : "Create your RideBD account."}
                </h1>
                <p className="mt-2 text-sm leading-6 text-brand-muted">
                  {mode === "login" ? "Sign in securely with your email and password." : "Create an account with your name, email and password."}
                </p>

                <div className="mt-6 grid grid-cols-2 rounded-xl border border-brand-line bg-white p-1" role="tablist" aria-label="Account access">
                  {[
                    ["login", "Login"],
                    ["register", "Register"],
                  ].map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      role="tab"
                      aria-selected={mode === value}
                      onClick={() => { setMode(value); setError(""); }}
                      className={`min-h-11 rounded-lg text-sm font-bold transition ${mode === value ? "bg-brand text-white" : "text-brand-muted hover:text-brand"}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <form onSubmit={submitCredentials} className="mt-5 space-y-4">
                  {mode === "register" && (
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold">Your name</span>
                      <input value={name} onChange={(event) => { setName(event.target.value); setError(""); }} autoComplete="name" placeholder="e.g. Samira Rahman" className={authInputClass} aria-invalid={Boolean(error && !name.trim())} />
                    </label>
                  )}
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-semibold">Email address</span>
                    <input type="email" required value={email} onChange={(event) => { setEmail(event.target.value); setError(""); }} autoComplete="email" placeholder="you@example.com" className={authInputClass} />
                  </label>
                  <div>
                    <label htmlFor="auth-password" className="mb-1.5 block text-sm font-semibold">Password</label>
                    <div className="relative">
                      <input id="auth-password" type={showPassword ? "text" : "password"} required minLength={8} value={password} onChange={(event) => { setPassword(event.target.value); setError(""); }} autoComplete={mode === "register" ? "new-password" : "current-password"} placeholder="At least 8 characters" className={`${authInputClass} pr-12`} />
                      <button
                        type="button"
                        onClick={() => setShowPassword((visible) => !visible)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        aria-pressed={showPassword}
                        className="absolute inset-y-0 right-1 flex w-10 items-center justify-center rounded-lg text-brand-muted transition hover:text-brand"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  {mode === "register" && (
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-white p-3">
                      <input type="checkbox" checked={consented} onChange={(event) => { setConsented(event.target.checked); setError(""); }} className="checkbox checkbox-primary checkbox-sm mt-0.5 shrink-0" />
                      <span className="text-xs leading-5 text-brand-muted">
                        I agree to the{" "}
                        <a href="#terms" onClick={(event) => { event.preventDefault(); setPolicy("Terms"); }} className="font-semibold text-brand underline underline-offset-2">Terms</a>
                        {" "}and{" "}
                        <a href="#privacy" onClick={(event) => { event.preventDefault(); setPolicy("Privacy"); }} className="font-semibold text-brand underline underline-offset-2">Privacy Policy</a>.
                      </span>
                    </label>
                  )}
                  {error && <p role="alert" className="text-sm text-[#B42318]">{error}</p>}
                  <p className="rounded-xl bg-white p-3 text-xs leading-5 text-brand-muted">Your email is used to sign in and manage your account. Passwords are never stored in plain text. Browsing remains open without an account.</p>
                  <button disabled={busy} type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60">
                    {busy ? (mode === "register" ? "Creating account…" : "Signing in…") : mode === "register" ? "Create account" : "Login"}
                    {busy && <span className="loading loading-spinner loading-xs" />}
                  </button>
                </form>
                <p className="mt-5 text-center text-xs text-brand-muted">
                  Browsing does not require an account.{" "}
                  <button type="button" onClick={onBrowse} className="font-bold text-brand underline underline-offset-2">Continue browsing</button>
                </p>
                <p className="mt-4 text-center text-[10px] leading-5 text-brand-muted">Secure authentication is provided by this RideBD server.</p>
            </div>
          </div>
          <p className="mx-auto w-full max-w-[420px] text-center text-[10px] text-brand-muted">© 2026 RideBD · Your ride, your journey</p>
        </section>

        <aside aria-hidden="true" className="relative hidden min-h-screen overflow-hidden bg-brand px-10 py-12 lg:flex lg:items-center lg:justify-center">
          <div className="absolute inset-0 bg-brand-dark" />
          <svg className="relative h-full max-h-[840px] w-full max-w-[680px]" viewBox="0 0 680 840" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="1" width="678" height="838" rx="34" fill="#0C6B62" />
            <circle cx="542" cy="145" r="152" fill="#084F49" />
            <circle cx="542" cy="145" r="92" stroke="#F4B544" strokeWidth="2" opacity=".8" />
            <circle cx="542" cy="145" r="118" stroke="#F7F8F5" strokeWidth="1.5" opacity=".32" />
            <path d="M-25 664C98 563 133 691 242 586C352 481 338 310 482 261C568 232 650 266 712 314" stroke="#084F49" strokeWidth="150" strokeLinecap="round" />
            <path d="M-27 664C96 563 131 691 240 586C350 481 336 310 480 261C566 232 648 266 710 314" stroke="#F7F8F5" strokeWidth="3" strokeLinecap="round" strokeDasharray="15 18" opacity=".8" />
            <path d="M-54 718C69 617 104 745 213 640C323 535 309 364 453 315C539 286 621 320 683 368" stroke="#F4B544" strokeWidth="3" strokeLinecap="round" opacity=".95" />
            <path d="M-9 610C114 509 149 637 258 532C368 427 354 256 498 207C584 178 666 212 728 260" stroke="#F7F8F5" strokeWidth="2" strokeLinecap="round" opacity=".32" />
            <rect x="78" y="128" width="174" height="174" rx="28" fill="#084F49" transform="rotate(-12 78 128)" />
            <path d="M139 233L183 165L224 226" stroke="#F4B544" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="144" cy="244" r="17" fill="#F7F8F5" />
            <circle cx="229" cy="239" r="17" fill="#F7F8F5" />
            <path d="M104 392H225" stroke="#F7F8F5" strokeWidth="2" strokeLinecap="round" opacity=".58" />
            <path d="M104 421H192" stroke="#F4B544" strokeWidth="3" strokeLinecap="round" />
            <path d="M104 450H209" stroke="#F7F8F5" strokeWidth="2" strokeLinecap="round" opacity=".38" />
            <circle cx="106" cy="540" r="7" fill="#F4B544" />
            <circle cx="138" cy="540" r="7" fill="#F7F8F5" opacity=".7" />
            <circle cx="170" cy="540" r="7" fill="#F7F8F5" opacity=".42" />
            <path d="M434 612L492 554L542 604" stroke="#F4B544" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="430" y="612" width="126" height="4" rx="2" fill="#F7F8F5" opacity=".65" />
          </svg>
        </aside>
      </div>
      {policy && (
        <Modal title={`${policy} - RideBD`} onClose={() => setPolicy("")}>
          <div className="flex items-center justify-between border-b border-brand-line px-5 py-4">
            <h2 className="font-bold">{policy}</h2>
            <button type="button" onClick={() => setPolicy("")} aria-label={`Close ${policy}`} className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-brand-canvas"><X size={18} /></button>
          </div>
          <div className="p-5 text-sm leading-6 text-brand-muted">
            <p>{policy === "Terms"
              ? "Use RideBD respectfully and keep account credentials private. Listing details are illustrative, not live offers. RideBD does not guarantee transactions or process payments."
              : "RideBD stores your name, email and salted password hash in its account database, and uses an HTTP-only session cookie to keep you signed in. Do not reuse passwords from other services."}</p>
          </div>
        </Modal>
      )}
    </main>
  );
}

function BuyerActionModal({ action, bike, searchLabel, initialMethod, onClose }) {
  const [mode, setMode] = useState(action);
  const [stage, setStage] = useState(action === "signin" ? "phone" : "form");
  const [message, setMessage] = useState("");
  const [frequency, setFrequency] = useState("Daily");
  const [reportReason, setReportReason] = useState("Misleading listing");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const title = mode === "save-search"
      ? "Save this search"
      : mode === "contact"
        ? initialMethod === "call" ? "Call the seller" : "Message the seller"
        : mode === "report"
          ? "Report or block listing"
          : "RideBD";

  const saveSearch = () => {
    setError("");
    setBusy(true);
    window.setTimeout(() => {
      try {
        const existing = JSON.parse(window.localStorage.getItem("ridebd_saved_searches") || "[]");
        if (!Array.isArray(existing)) throw new Error("Saved searches are not in the expected format.");
        window.localStorage.setItem("ridebd_saved_searches", JSON.stringify([
          ...existing,
          { label: searchLabel, frequency, createdAt: new Date().toISOString() },
        ]));
        setBusy(false);
        setStage("success");
      } catch {
        setBusy(false);
        setError("This search could not be saved in this browser. Check browser storage and try again.");
      }
    }, 350);
  };

  const submitContactMessage = (event) => {
    event.preventDefault();
    if (message.trim().length < 5) {
      setError("Add a short message with at least 5 characters.");
      return;
    }
    setError("");
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setStage("success");
    }, 500);
  };

  const submitReport = (blocked = false) => {
    setStage(blocked ? "blocked" : "reported");
  };

  return (
    <Modal title={title} onClose={onClose}>
      <div className="flex items-start justify-between gap-4 border-b border-brand-line px-5 py-4 sm:px-7">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">RideBD buyer tools</p>
          <h2 className="mt-1 text-xl font-extrabold tracking-[-0.03em]">{title}</h2>
        </div>
        <button onClick={onClose} aria-label="Close dialog" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-brand-muted hover:bg-brand-canvas"><X size={18} /></button>
      </div>

      <div className="p-5 sm:p-7">
        {mode === "save-search" && stage === "form" && (
          <div>
            <p className="text-sm leading-6 text-brand-muted">Keep these filters handy and choose how often you’d like alerts. You can browse and save without registering.</p>
            <div className="mt-4 rounded-xl bg-brand-canvas p-4 text-sm font-semibold">{searchLabel}</div>
            <label className="mt-5 block">
              <span className="mb-1.5 block text-sm font-semibold">Alert frequency</span>
              <select value={frequency} onChange={(event) => setFrequency(event.target.value)} className="select select-bordered h-12 min-h-0 w-full border-brand-line bg-white text-sm">
                <option>Instant</option>
                <option>Daily</option>
                <option>Weekly</option>
                <option>No alerts</option>
              </select>
            </label>
            <p className="mt-3 text-xs leading-5 text-brand-muted">Your preference is saved in this browser. Notifications are not sent.</p>
            {error && <p role="alert" className="mt-2 text-sm text-[#B42318]">{error}</p>}
            <button disabled={busy} onClick={saveSearch} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60">
              <Bookmark size={16} /> {busy ? "Saving…" : "Save search"} {busy && <span className="loading loading-spinner loading-xs" />}
            </button>
          </div>
        )}

        {mode === "save-search" && stage === "success" && (
          <div className="py-3 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E7F4EC] text-[#247A54]"><Check size={23} /></span>
            <h3 className="mt-4 text-lg font-bold">Search saved</h3>
            <p className="mt-1 text-sm leading-6 text-brand-muted">Your {frequency.toLowerCase()} alert preference is saved in this browser. Alerts are not sent.</p>
            <button onClick={onClose} className="mt-5 min-h-12 w-full rounded-xl bg-brand px-4 text-sm font-bold text-white">Done</button>
          </div>
        )}

        {mode === "contact" && stage === "form" && initialMethod === "call" && (
          <div>
            <p className="text-sm leading-6 text-brand-muted">Seller · {bike?.seller || "Seller"}. Contact details are not available for this listing.</p>
            <div className="mt-4 rounded-xl border border-brand-line bg-brand-canvas p-4">
              <p className="text-sm font-bold">Call seller</p>
              <p className="mt-1 text-xs leading-5 text-brand-muted">No call will be placed because this listing has no contact number.</p>
            </div>
            <p className="mt-3 rounded-xl bg-brand-canvas p-3 text-xs leading-5 text-brand-muted">If you arrange a viewing, meet in a familiar public place during daylight. RideBD does not guarantee a transaction.</p>
            <button onClick={() => setStage("call-result")} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white"><Phone size={16} /> Continue to call</button>
            <button onClick={() => { setMode("report"); setStage("form"); }} className="mt-3 min-h-11 w-full text-sm font-semibold text-brand">Report or block this listing</button>
          </div>
        )}

        {mode === "contact" && stage === "form" && initialMethod === "message" && (
          <form onSubmit={submitContactMessage}>
            <p className="text-sm leading-6 text-brand-muted">Message {bike?.seller || "the seller"} about <span className="font-semibold text-brand-ink">{bike?.title}</span>. No name, number, or private documents are requested.</p>
            <label className="mt-5 block">
              <span className="mb-1.5 block text-sm font-semibold">Your message</span>
              <textarea value={message} onChange={(event) => setMessage(event.target.value.slice(0, 500))} rows={4} maxLength={500} placeholder="Hi, is the bike available? Could I arrange a viewing?" className="textarea textarea-bordered w-full border-brand-line bg-white text-sm leading-6" aria-invalid={Boolean(error)} />
              <span className="mt-1 block text-right text-xs text-brand-muted">{message.length}/500</span>
            </label>
            {error && <p role="alert" className="mt-2 text-sm text-[#B42318]">{error}</p>}
            <p className="mt-2 rounded-xl bg-brand-canvas p-3 text-xs leading-5 text-brand-muted">Meet in a familiar public place during daylight. RideBD does not guarantee a transaction.</p>
            <button disabled={busy} type="submit" className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60">
              <MessageCircle size={16} /> {busy ? "Sending…" : "Send message"} {busy && <span className="loading loading-spinner loading-xs" />}
            </button>
            <button type="button" onClick={() => { setMode("report"); setError(""); }} className="mt-2 min-h-11 w-full text-sm font-semibold text-brand">Report or block this listing</button>
          </form>
        )}

        {mode === "contact" && stage === "call-result" && (
          <div className="py-3 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-canvas text-brand"><Phone size={21} /></span>
            <h3 className="mt-4 text-lg font-bold">No call was placed</h3>
            <p className="mt-1 text-sm leading-6 text-brand-muted">This listing has no contact number. No contact details were exposed.</p>
            <button onClick={onClose} className="mt-5 min-h-12 w-full rounded-xl bg-brand px-4 text-sm font-bold text-white">Done</button>
          </div>
        )}

        {mode === "contact" && stage === "success" && (
          <div className="py-3 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E7F4EC] text-[#247A54]"><Check size={23} /></span>
            <h3 className="mt-4 text-lg font-bold">Message prepared</h3>
            <p className="mt-1 text-sm leading-6 text-brand-muted">Your message was prepared in this browser, but it was not sent to the seller.</p>
            <button onClick={onClose} className="mt-5 min-h-12 w-full rounded-xl bg-brand px-4 text-sm font-bold text-white">Done</button>
          </div>
        )}

        {mode === "report" && stage === "form" && (
          <div>
            <p className="text-sm leading-6 text-brand-muted">Choose an action. Reports are not sent to a moderation team and blocking does not change account access.</p>
            <label className="mt-5 block">
              <span className="mb-1.5 block text-sm font-semibold">Report reason</span>
              <select value={reportReason} onChange={(event) => setReportReason(event.target.value)} className="select select-bordered h-12 min-h-0 w-full border-brand-line bg-white text-sm">
                <option>Misleading listing</option>
                <option>Suspicious request or scam</option>
                <option>Inappropriate content</option>
                <option>Other concern</option>
              </select>
            </label>
            <button onClick={() => submitReport(false)} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white"><Flag size={16} /> Report listing</button>
            <button onClick={() => submitReport(true)} className="mt-2 min-h-12 w-full rounded-xl border border-brand-line px-4 text-sm font-semibold text-brand">Block this listing</button>
          </div>
        )}

        {mode === "report" && (stage === "reported" || stage === "blocked") && (
          <div className="py-3 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-canvas text-brand"><Check size={21} /></span>
            <h3 className="mt-4 text-lg font-bold">{stage === "blocked" ? "Listing hidden in this browser" : "Report noted"}</h3>
            <p className="mt-1 text-sm leading-6 text-brand-muted">{stage === "blocked" ? "The listing remains visible after this page reload. No seller account was changed." : `${reportReason} was selected. The report was not sent to RideBD.`}</p>
            <button onClick={onClose} className="mt-5 min-h-12 w-full rounded-xl bg-brand px-4 text-sm font-bold text-white">Done</button>
          </div>
        )}

      </div>
    </Modal>
  );
}

function SellBikeWizard({ isBangla, onClose, notify }) {
  const draftKey = "ridebd_sell_bike_draft";
  const [step, setStep] = useState(0);
  const [postSubmitted, setPostSubmitted] = useState(false);
  const [saveStatus, setSaveStatus] = useState("Saved");
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(draftKey));
      return saved || {
        make: "",
        model: "",
        year: "",
        engine: "",
        registration: "",
        location: "",
        mileage: "",
        condition: "",
        serviceNotes: "",
        knownIssues: "",
        ownership: "",
        description: "",
        askingPrice: "",
        negotiable: false,
        sellerType: "",
        inspection: false,
      };
    } catch {
      return {
        make: "", model: "", year: "", engine: "", registration: "", location: "",
        mileage: "", condition: "", serviceNotes: "", knownIssues: "", ownership: "",
        description: "", askingPrice: "", negotiable: false, sellerType: "", inspection: false,
      };
    }
  });
  const [photoUploads, setPhotoUploads] = useState([
    { name: "", progress: 0 },
    { name: "", progress: 0 },
    { name: "", progress: 0 },
  ]);
  const [documentUploads, setDocumentUploads] = useState([]);

  useEffect(() => {
    setSaveStatus("Saving...");
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(draftKey, JSON.stringify(form));
        setSaveStatus("Saved");
      } catch (error) {
        console.error("Could not save bike listing draft:", error);
        setSaveStatus("Draft could not be saved");
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [form]);

  const stepLabels = isBangla
    ? ["বাইকের তথ্য", "অবস্থা", "ছবি ও কাগজ", "দাম ও প্রকাশ"]
    : ["Bike basics", "Condition", "Photos & documents", "Price & preview"];

  const update = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const validateStep = () => {
    const nextErrors = {};
    if (step === 0) {
      ["make", "model", "year", "engine", "registration", "location"].forEach((field) => {
        if (!String(form[field]).trim()) nextErrors[field] = "This field is required";
      });
      if (form.year && (Number(form.year) < 1990 || Number(form.year) > 2026)) {
        nextErrors.year = "Enter a year from 1990 to 2026";
      }
    }
    if (step === 1) {
      if (!String(form.mileage).trim()) nextErrors.mileage = "Enter the approximate mileage";
      if (!form.condition) nextErrors.condition = "Choose the overall condition";
      if (!String(form.description).trim()) nextErrors.description = "Add a short description";
    }
    if (step === 3) {
      if (!String(form.askingPrice).trim()) nextErrors.askingPrice = "Enter an asking price";
      if (!form.sellerType) nextErrors.sellerType = "Choose a seller type";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const goNext = () => {
    if (!validateStep()) return;
    setStep((current) => Math.min(current + 1, 3));
  };

  const addPhoto = (index, file) => {
    if (!file) return;
    setPhotoUploads((current) => current.map((item, itemIndex) =>
      itemIndex === index ? { name: file.name, progress: 12 } : item,
    ));
    let progress = 12;
    const timer = window.setInterval(() => {
      progress = Math.min(progress + 22, 100);
      setPhotoUploads((current) => current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, progress } : item,
      ));
      if (progress >= 100) window.clearInterval(timer);
    }, 260);
  };

  const addDocuments = (files) => {
    const additions = Array.from(files).map((file) => ({ name: file.name, progress: 16 }));
    setDocumentUploads((current) => [...current, ...additions]);
    additions.forEach((_, indexOffset) => {
      let progress = 16;
      const itemIndex = documentUploads.length + indexOffset;
      const timer = window.setInterval(() => {
        progress = Math.min(progress + 28, 100);
        setDocumentUploads((current) => current.map((item, index) =>
          index === itemIndex ? { ...item, progress } : item,
        ));
        if (progress >= 100) window.clearInterval(timer);
      }, 260);
    });
  };

  const resetDraft = () => {
    localStorage.removeItem(draftKey);
    setForm({
      make: "", model: "", year: "", engine: "", registration: "", location: "",
      mileage: "", condition: "", serviceNotes: "", knownIssues: "", ownership: "",
      description: "", askingPrice: "", negotiable: false, sellerType: "", inspection: false,
    });
    setPhotoUploads([{ name: "", progress: 0 }, { name: "", progress: 0 }, { name: "", progress: 0 }]);
    setDocumentUploads([]);
    setStep(0);
    setErrors({});
  };

  const publish = () => {
    if (!validateStep()) return;
    localStorage.removeItem(draftKey);
    setPostSubmitted(true);
  };

  const inputClass = "input input-bordered h-11 w-full border-brand-line bg-white text-sm focus:border-brand";
  const selectClass = "select select-bordered h-11 min-h-0 w-full border-brand-line bg-white text-sm focus:border-brand";
  const textareaClass = "textarea textarea-bordered w-full resize-none border-brand-line bg-white text-sm leading-6 focus:border-brand";

  return (
    <div className="flex min-h-0 flex-col">
      {!postSubmitted ? (
        <>
          <div className="border-b border-brand-line px-5 py-4 sm:px-7">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">Free listing</p>
                <h2 className="mt-1 text-xl font-extrabold tracking-[-0.03em]">Sell your bike</h2>
              </div>
              <button onClick={onClose} aria-label="Close listing form" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-brand-muted hover:bg-brand-canvas"><X size={18} /></button>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-brand-ink">{stepLabels[step]}</p>
                <button
                  type="button"
                  onClick={() => {
                    try {
                      localStorage.setItem(draftKey, JSON.stringify(form));
                      setSaveStatus("Saved");
                      notify("Draft saved. Resume anytime.");
                      onClose();
                    } catch (error) {
                      console.error("Could not save bike listing draft:", error);
                      setSaveStatus("Draft could not be saved");
                      notify("Draft could not be saved. Check browser storage and try again.");
                    }
                  }}
                  className="min-h-11 px-2 text-xs font-semibold text-brand"
                >
                  Save &amp; exit
                </button>
              </div>
              <div className="mt-2 grid grid-cols-4 gap-2" aria-label={`Step ${step + 1} of 4`}>
                {stepLabels.map((label, index) => (
                  <div key={label}>
                    <span className={`block h-1.5 rounded-full ${index <= step ? "bg-brand" : "bg-brand-line"}`} />
                    <span className="mt-1 hidden text-[10px] text-brand-muted sm:block">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={(event) => event.preventDefault()} className="p-5 sm:p-7">
            {step === 0 && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-lg font-bold">Start with the basics</h3>
                  <p className="mt-1 text-sm text-brand-muted">A few accurate details help buyers know what to expect.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="form-control gap-1.5">
                    <span className="text-xs font-semibold">Make</span>
                    <select value={form.make} onChange={(event) => update("make", event.target.value)} className={selectClass}>
                      <option value="">Choose make</option>
                      {brands.slice(1).map((item) => <option key={item}>{item}</option>)}
                      <option>Other</option>
                    </select>
                    {errors.make && <span className="text-xs text-[#B42318]">{errors.make}</span>}
                  </label>
                  <label className="form-control gap-1.5">
                    <span className="text-xs font-semibold">Model</span>
                    <input value={form.model} onChange={(event) => update("model", event.target.value)} placeholder="e.g. FZ-S V3" className={inputClass} />
                    {errors.model && <span className="text-xs text-[#B42318]">{errors.model}</span>}
                  </label>
                  <label className="form-control gap-1.5">
                    <span className="text-xs font-semibold">Model year</span>
                    <input value={form.year} onChange={(event) => update("year", event.target.value)} type="number" min="1990" max="2026" placeholder="e.g. 2022" className={inputClass} />
                    {errors.year && <span className="text-xs text-[#B42318]">{errors.year}</span>}
                  </label>
                  <label className="form-control gap-1.5">
                    <span className="text-xs font-semibold">Engine capacity (cc)</span>
                    <input value={form.engine} onChange={(event) => update("engine", event.target.value)} type="number" min="50" placeholder="e.g. 149" className={inputClass} />
                    {errors.engine && <span className="text-xs text-[#B42318]">{errors.engine}</span>}
                  </label>
                  <label className="form-control gap-1.5">
                    <span className="text-xs font-semibold">Registration status</span>
                    <select value={form.registration} onChange={(event) => update("registration", event.target.value)} className={selectClass}>
                      <option value="">Choose status</option>
                      <option>Registered</option>
                      <option>Registration pending</option>
                      <option>Not registered</option>
                    </select>
                    {errors.registration && <span className="text-xs text-[#B42318]">{errors.registration}</span>}
                  </label>
                  <label className="form-control gap-1.5">
                    <span className="text-xs font-semibold">Location</span>
                    <input value={form.location} onChange={(event) => update("location", event.target.value)} placeholder="e.g. Mirpur, Dhaka" className={inputClass} />
                    {errors.location && <span className="text-xs text-[#B42318]">{errors.location}</span>}
                  </label>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-lg font-bold">Describe its current condition</h3>
                  <p className="mt-1 text-sm text-brand-muted">Be clear about known repairs or issues. It helps build trust.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="form-control gap-1.5">
                    <span className="text-xs font-semibold">Mileage (km)</span>
                    <input value={form.mileage} onChange={(event) => update("mileage", event.target.value)} type="number" min="0" placeholder="e.g. 12400" className={inputClass} />
                    {errors.mileage && <span className="text-xs text-[#B42318]">{errors.mileage}</span>}
                  </label>
                  <label className="form-control gap-1.5">
                    <span className="text-xs font-semibold">Overall condition</span>
                    <select value={form.condition} onChange={(event) => update("condition", event.target.value)} className={selectClass}>
                      <option value="">Choose condition</option>
                      <option>Excellent</option>
                      <option>Very good</option>
                      <option>Good</option>
                      <option>Needs repair</option>
                    </select>
                    {errors.condition && <span className="text-xs text-[#B42318]">{errors.condition}</span>}
                  </label>
                  <label className="form-control gap-1.5">
                    <span className="text-xs font-semibold">Ownership count <span className="font-normal text-brand-muted">(if known)</span></span>
                    <select value={form.ownership} onChange={(event) => update("ownership", event.target.value)} className={selectClass}>
                      <option value="">Prefer not to say</option>
                      <option>First owner</option>
                      <option>Second owner</option>
                      <option>Third owner or more</option>
                    </select>
                  </label>
                  <label className="form-control gap-1.5">
                    <span className="text-xs font-semibold">Service or repairs</span>
                    <input value={form.serviceNotes} onChange={(event) => update("serviceNotes", event.target.value)} placeholder="e.g. Chain replaced last month" className={inputClass} />
                  </label>
                </div>
                <label className="form-control gap-1.5">
                  <span className="text-xs font-semibold">Known issues</span>
                  <input value={form.knownIssues} onChange={(event) => update("knownIssues", event.target.value)} placeholder="e.g. Minor scratch near left mirror" className={inputClass} />
                </label>
                <label className="form-control gap-1.5">
                  <span className="text-xs font-semibold">Description</span>
                  <textarea value={form.description} onChange={(event) => update("description", event.target.value)} rows={4} placeholder="e.g. Used for city commuting; regularly serviced and kept under a cover." className={textareaClass} />
                  {errors.description && <span className="text-xs text-[#B42318]">{errors.description}</span>}
                </label>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold">Add photos and documents</h3>
                  <p className="mt-1 text-sm leading-6 text-brand-muted">Use clear, recent photos in daylight. Show the full bike, speedometer, left/right side, and any visible damage.</p>
                </div>

                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-bold">Bike photos</p>
                    <span className="text-xs text-brand-muted">{photoUploads.filter((item) => item.progress === 100).length} uploaded</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {photoUploads.map((item, index) => (
                      <label key={index} className="relative flex aspect-[4/3] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-brand-line bg-brand-canvas text-center transition hover:border-brand">
                        {item.name ? (
                          <>
                            <FileText size={20} className="text-brand" />
                            <span className="mt-2 max-w-[90%] truncate px-1 text-[10px] font-semibold">{item.name}</span>
                            {item.progress < 100 ? (
                              <div className="absolute inset-x-3 bottom-3 h-1.5 overflow-hidden rounded-full bg-brand-line">
                                <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${item.progress}%` }} />
                              </div>
                            ) : (
                              <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#247A54] text-white"><Check size={12} /></span>
                            )}
                          </>
                        ) : (
                          <>
                            <Plus size={20} className="text-brand" />
                            <span className="mt-1.5 text-[10px] font-semibold text-brand-muted">{index === 0 ? "Main photo" : `Photo ${index + 1}`}</span>
                          </>
                        )}
                        <input type="file" accept="image/*" className="hidden" onChange={(event) => addPhoto(index, event.target.files?.[0])} />
                      </label>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-brand-line p-4">
                  <div className="flex items-start gap-3">
                    <ShieldCheck size={18} className="mt-0.5 shrink-0 text-brand" />
                    <div>
                      <p className="text-sm font-bold">Private documents <span className="ml-1 rounded-full bg-[#FFF4D6] px-2 py-0.5 text-[10px] font-bold text-[#7A5200]">PRIVATE</span></p>
                      <p className="mt-1 text-xs leading-5 text-brand-muted">Documents are optional and should only be reviewed privately. Never display sensitive documents publicly.</p>
                    </div>
                  </div>
                  <label className="mt-3 flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-brand-line bg-brand-canvas px-4 text-sm font-semibold text-brand hover:border-brand">
                    <Plus size={15} className="mr-2" /> Add private documents
                    <input type="file" accept=".pdf,image/*" multiple className="hidden" onChange={(event) => addDocuments(event.target.files)} />
                  </label>
                  {documentUploads.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {documentUploads.map((item, index) => (
                        <div key={`${item.name}-${index}`} className="rounded-lg border border-brand-line p-3">
                          <div className="flex items-center justify-between gap-3">
                            <span className="max-w-[70%] truncate text-xs font-semibold">{item.name}</span>
                            <span className="text-[10px] text-brand-muted">{item.progress < 100 ? `${item.progress}%` : "Private"}</span>
                          </div>
                          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-line">
                            <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${item.progress}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  <p className="mt-3 flex items-center gap-1.5 text-[11px] leading-5 text-brand-muted">
                    <ShieldCheck size={12} /> Files stay in this browser; they are not uploaded or saved to a listing. Sensitive documents will not appear in the listing preview.
                  </p>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(280px,1.1fr)]">
                <div className="space-y-5">
                  <div>
                    <h3 className="text-lg font-bold">Set a price</h3>
                    <p className="mt-1 text-sm text-brand-muted">Choose a realistic figure and make it easy to message you.</p>
                  </div>
                  <label className="form-control gap-1.5">
                    <span className="text-xs font-semibold">Asking price (BDT)</span>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-brand-muted">৳</span>
                      <input value={form.askingPrice} onChange={(event) => update("askingPrice", event.target.value)} type="number" min="1" placeholder="250000" className={`${inputClass} pl-8`} />
                    </div>
                    {errors.askingPrice && <span className="text-xs text-[#B42318]">{errors.askingPrice}</span>}
                  </label>
                  <label className="flex cursor-pointer items-center justify-between rounded-xl border border-brand-line p-4">
                    <span>
                      <span className="block text-sm font-semibold">Price is negotiable</span>
                      <span className="mt-0.5 block text-xs text-brand-muted">Let buyers know they can discuss the price.</span>
                    </span>
                    <input type="checkbox" checked={form.negotiable} onChange={(event) => update("negotiable", event.target.checked)} className="toggle toggle-primary" />
                  </label>
                  <label className="form-control gap-1.5">
                    <span className="text-xs font-semibold">Seller type</span>
                    <select value={form.sellerType} onChange={(event) => update("sellerType", event.target.value)} className={selectClass}>
                      <option value="">Choose seller type</option>
                      <option>Private seller</option>
                      <option>Dealer</option>
                    </select>
                    {errors.sellerType && <span className="text-xs text-[#B42318]">{errors.sellerType}</span>}
                  </label>
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-brand-canvas p-4">
                    <input type="checkbox" checked={form.inspection} onChange={(event) => update("inspection", event.target.checked)} className="checkbox checkbox-primary checkbox-sm mt-0.5" />
                    <span>
                      <span className="block text-sm font-semibold">I’m interested in an optional independent inspection</span>
                      <span className="mt-1 block text-xs leading-5 text-brand-muted">This is not a required step or a forced purchase. RideBD does not confirm that a bike or seller is verified unless a check is specifically shown as completed.</span>
                    </span>
                  </label>
                </div>

                <aside>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-brand">Listing preview</p>
                  <article className="overflow-hidden rounded-2xl border border-brand-line bg-white shadow-sm">
                    <div className="relative flex h-36 items-center justify-center bg-brand-canvas">
                      <Bike size={42} className="text-brand-line" />
                      <span className="absolute bottom-3 left-3 rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-brand-muted">{photoUploads.filter((item) => item.progress === 100).length} photos uploaded</span>
                    </div>
                    <div className="p-4">
                      <p className="text-xs font-semibold text-brand">{form.make || "Make"} · {form.year || "Year"}</p>
                      <h4 className="mt-1 font-bold">{form.make || "Bike make"} {form.model || "Model"}</h4>
                      <p className="mt-1 text-xs text-brand-muted">{form.mileage || "—"} km · {form.engine || "—"} cc · {form.location || "Location not added"}</p>
                      <p className="mt-4 text-xl font-extrabold">{form.askingPrice ? `৳${new Intl.NumberFormat("en-BD").format(Number(form.askingPrice))}` : "৳—"} <span className="text-xs font-medium text-brand-muted">{form.negotiable ? " · Negotiable" : ""}</span></p>
                      <p className="mt-2 text-xs text-brand-muted">{form.sellerType || "Seller type not selected"} · {form.condition || "Condition not selected"}</p>
                    </div>
                  </article>
                </aside>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-brand-line pt-5">
              <div className="flex items-center gap-3">
                {step > 0 ? (
                  <button type="button" onClick={() => setStep((current) => Math.max(current - 1, 0))} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-brand-line px-4 text-sm font-semibold text-brand-ink hover:border-brand">
                    <ArrowRight size={15} className="rotate-180" /> Back
                  </button>
                ) : (
                  <button type="button" onClick={resetDraft} className="text-xs font-semibold text-brand-muted hover:text-brand">Clear draft</button>
                )}
              </div>
              {step < 3 ? (
                <button type="button" onClick={goNext} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-dark">
                  Next <ArrowRight size={15} />
                </button>
              ) : (
                <button type="button" onClick={publish} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-dark">
                  Publish listing <ArrowUpRight size={15} />
                </button>
              )}
            </div>
            <p className="mt-3 text-center text-[10px] text-brand-muted">{saveStatus} in this browser · Files are not uploaded</p>
          </form>
        </>
      ) : (
        <div className="px-6 py-12 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E7F4EC] text-[#247A54]"><Check size={26} /></span>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-brand">Listing ready</p>
          <h3 className="mt-2 text-xl font-extrabold">Your bike listing is prepared</h3>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-brand-muted">Your listing details are saved in this browser only. Nothing was published or uploaded.</p>
          {form.inspection && (
            <p className="mx-auto mt-4 max-w-sm rounded-lg bg-brand-canvas px-4 py-3 text-xs leading-5 text-brand-muted">Independent inspection interest has been saved as optional. No booking or payment was made.</p>
          )}
          <button onClick={onClose} className="mt-5 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white">Done</button>
        </div>
      )}
    </div>
  );
}

function SearchResultsPage({
  isBangla,
  query,
  location,
  brand,
  sort,
  setSort,
  filteredBikes,
  visibleBikes,
  currentPage,
  pageCount,
  onPageChange,
  activeFilters,
  onClearFilters,
  onNavigateHome,
  onOpenFilters,
  filtersContent,
  favorites,
  onFavorite,
  onOpenBike,
  onCompare,
  compareIds,
  comparedBikes,
  onOpenCompare,
  onClearCompare,
  onSaveSearch,
  status,
  onRetry,
}) {
  const searchSummary = [
    query.trim() ? `${isBangla ? "মডেল" : "Model"}: ${query.trim()}` : "",
    brand !== "All bikes" ? `${isBangla ? "ব্র্যান্ড" : "Make"}: ${brand}` : "",
    location !== "Anywhere in Bangladesh" ? `${isBangla ? "জেলা" : "District"}: ${location}` : "",
  ].filter(Boolean);

  return (
    <section className={`min-h-[70vh] bg-brand-canvas ${comparedBikes.length > 0 ? "pb-32" : ""}`}>
      <div className="mx-auto max-w-[1700px] px-4 py-8 sm:px-6 lg:px-8">
        <button onClick={onNavigateHome} className="mb-5 text-sm font-semibold text-brand hover:text-brand-dark">
          <span className="mr-1 inline-block rotate-180">→</span>
          {isBangla ? "হোমপেজ" : "Home"}
        </button>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-extrabold tracking-[-0.045em] sm:text-4xl">{isBangla ? "ব্যবহৃত মোটরসাইকেল খুঁজুন" : "Browse used motorcycles"}</h1>
            {searchSummary.length > 0 && <p className="mt-2 text-xs text-brand-muted">{searchSummary.join(" · ")}</p>}
          </div>
          <label className="flex h-11 items-center gap-2 self-start rounded-lg border border-brand-line bg-white px-3 text-xs text-brand-muted sm:self-auto">
            <ArrowDownUp size={14} />
            <span>{isBangla ? "সাজান:" : "Sort:"}</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)} className="bg-transparent text-xs font-semibold text-brand-ink outline-none">
              <option value="Recommended">{isBangla ? "প্রস্তাবিত" : "Recommended"}</option>
              <option value="Price: low to high">{isBangla ? "দাম: কম থেকে বেশি" : "Price: low to high"}</option>
              <option value="Price: high to low">{isBangla ? "দাম: বেশি থেকে কম" : "Price: high to low"}</option>
              <option value="Year: newest first">{isBangla ? "বছর: নতুন আগে" : "Year: newest first"}</option>
            </select>
          </label>
        </div>

        {activeFilters.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {activeFilters.map((filter) => (
              <button
                key={filter.id}
                onClick={filter.clear}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-line bg-white px-3 text-xs font-medium text-brand-ink hover:border-brand"
              >
                {filter.label} <X size={13} className="text-brand-muted" />
              </button>
            ))}
            <button onClick={onClearFilters} className="min-h-11 px-3 text-xs font-semibold text-brand hover:text-brand-dark">
              {isBangla ? "সব মুছুন" : "Clear all"}
            </button>
          </div>
        )}

        <div className="mt-6 grid items-start gap-5 lg:grid-cols-[244px_minmax(0,1fr)]">
          <aside className="hidden rounded-2xl border border-brand-line bg-white p-4 lg:block">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-bold"><SlidersHorizontal size={16} /> {isBangla ? "ফিল্টার" : "Filters"}</h2>
              {activeFilters.length > 0 && <span className="rounded-full bg-brand-canvas px-2 py-0.5 text-[11px] font-semibold text-brand">{activeFilters.length}</span>}
            </div>
            {filtersContent}
          </aside>

          <div>
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-sm text-brand-muted">
                <span className="font-bold text-brand-ink">{filteredBikes.length}</span> {isBangla ? "টি ফলাফল" : "results"}
              </p>
              <div className="flex items-center gap-2">
                <button onClick={onSaveSearch} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-brand-line bg-white px-3 text-xs font-semibold text-brand hover:border-brand sm:text-sm">
                  <Bookmark size={15} /> {isBangla ? "সার্চ সংরক্ষণ" : "Save search"}
                </button>
                <button onClick={onOpenFilters} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-brand-line bg-white px-3 text-sm font-semibold lg:hidden">
                  <SlidersHorizontal size={15} /> {isBangla ? "ফিল্টার" : "Filters"}
                  {activeFilters.length > 0 && <span className="rounded-full bg-brand px-1.5 py-0.5 text-[10px] text-white">{activeFilters.length}</span>}
                </button>
              </div>
            </div>

            {status === "loading" ? (
              <div aria-busy="true" aria-live="polite">
                <p className="sr-only">{isBangla ? "বাইক খোঁজা হচ্ছে" : "Loading listings"}</p>
                <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
                  {[0, 1, 2, 3].map((item) => (
                    <div key={item} className="overflow-hidden rounded-2xl border border-brand-line bg-white">
                      <div className="skeleton h-[290px] w-full rounded-none bg-brand-line sm:h-[270px]" />
                      <div className="space-y-3 p-4">
                        <div className="skeleton h-4 w-3/4 bg-brand-line" />
                        <div className="skeleton h-3 w-1/2 bg-brand-line" />
                        <div className="skeleton h-8 w-2/3 bg-brand-line" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : status === "error" ? (
              <div role="alert" className="rounded-2xl border border-brand-line bg-white px-6 py-14 text-center">
                <CircleHelp size={28} className="mx-auto text-brand-muted" />
                <h2 className="mt-4 font-bold">{isBangla ? "বিজ্ঞাপন লোড করা যায়নি" : "We couldn’t load the listings"}</h2>
                <p className="mt-1 text-sm text-brand-muted">{isBangla ? "আবার চেষ্টা করুন।" : "Please try again in a moment."}</p>
                <button onClick={onRetry} className="mt-4 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white">{isBangla ? "আবার চেষ্টা করুন" : "Retry"}</button>
              </div>
            ) : filteredBikes.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-brand-line bg-white px-6 py-16 text-center">
                <Search size={28} className="mx-auto text-brand-muted" />
                <h2 className="mt-4 font-bold">{isBangla ? "কোনো বাইক পাওয়া যায়নি" : "No bikes match these filters"}</h2>
                <p className="mt-1 text-sm text-brand-muted">{isBangla ? "ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।" : "Adjust or clear filters to see more listings."}</p>
                <button onClick={onClearFilters} className="mt-4 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white">{isBangla ? "সব ফিল্টার মুছুন" : "Clear all filters"}</button>
              </div>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
                {visibleBikes.map((bike) => (
                  <ListingCard
                    key={bike.id}
                    bike={bike}
                    isFavorite={favorites.includes(bike.id)}
                    onFavorite={onFavorite}
                    onOpen={onOpenBike}
                    language={isBangla ? "bn" : "en"}
                    onCompare={onCompare}
                    isCompared={compareIds.includes(bike.id)}
                  />
                ))}
                </div>
                {pageCount > 1 && (
                  <nav aria-label={isBangla ? "বিজ্ঞাপনের পৃষ্ঠা" : "Listing pages"} className="mt-8 flex flex-wrap items-center justify-center gap-2">
                    <button
                      onClick={() => onPageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="min-h-11 rounded-lg border border-brand-line bg-white px-3 text-sm font-semibold text-brand-ink transition hover:border-brand disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {isBangla ? "আগের" : "Previous"}
                    </button>
                    {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
                      <button
                        key={pageNumber}
                        onClick={() => onPageChange(pageNumber)}
                        aria-current={currentPage === pageNumber ? "page" : undefined}
                        aria-label={isBangla ? `পৃষ্ঠা ${pageNumber}` : `Page ${pageNumber}`}
                        className={`min-h-11 min-w-11 rounded-lg border px-3 text-sm font-semibold transition ${
                          currentPage === pageNumber
                            ? "border-brand bg-brand text-white"
                            : "border-brand-line bg-white text-brand-ink hover:border-brand"
                        }`}
                      >
                        {pageNumber}
                      </button>
                    ))}
                    <button
                      onClick={() => onPageChange(currentPage + 1)}
                      disabled={currentPage === pageCount}
                      className="min-h-11 rounded-lg border border-brand-line bg-white px-3 text-sm font-semibold text-brand-ink transition hover:border-brand disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {isBangla ? "পরের" : "Next"}
                    </button>
                  </nav>
                )}
              </>
            )}
          </div>
        </div>

        {comparedBikes.length > 0 && (
          <div className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-[560px] flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-line bg-white p-4 shadow-soft">
            <div>
              <p className="text-sm font-bold">{comparedBikes.length} {isBangla ? "টি বাইক নির্বাচিত" : `bike${comparedBikes.length === 1 ? "" : "s"} selected`}</p>
              <p className="text-xs text-brand-muted">{comparedBikes.length < 2 ? (isBangla ? "তুলনা করতে আরেকটি বাইক বাছুন" : "Select one more to compare") : (isBangla ? "সর্বোচ্চ ৩টি বাইক তুলনা করুন" : "Compare up to 3 bikes")}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={onClearCompare} className="min-h-11 rounded-lg px-3 text-xs font-semibold text-brand-muted hover:text-brand">{isBangla ? "মুছুন" : "Clear"}</button>
              <button onClick={onOpenCompare} disabled={comparedBikes.length < 2} className="min-h-11 rounded-lg bg-brand px-4 text-xs font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50">
                {isBangla ? "তুলনা করুন" : `Compare ${comparedBikes.length}`}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function BikeDetailPage({
  bike,
  relatedBikes,
  isBangla,
  favorites,
  onFavorite,
  onOpenBike,
  onNavigateBack,
  onContact,
  onBookInspection,
  onReserve,
  onCheckout,
  onReport,
}) {
  const specifications = [
    [isBangla ? "কোম্পানি" : "Company", bike.brand],
    [isBangla ? "মডেল" : "Model", bike.title.replace(`${bike.brand} `, "")],
    [isBangla ? "মডেল বছর" : "Model year", bike.year],
    [isBangla ? "ইঞ্জিন ক্ষমতা" : "Engine capacity", `${bike.cc} cc`],
    [isBangla ? "মাইলেজ" : "Mileage", bike.mileage],
    [isBangla ? "অবস্থা" : "Condition", bike.condition],
    [isBangla ? "বিক্রেতার ধরন" : "Seller type", bike.sellerType],
    [isBangla ? "অবস্থান" : "Location", bike.location],
  ];
  const verificationStates = [
    {
      label: isBangla ? "ফোন" : "Phone",
      status: isBangla ? "যাচাই করা হয়নি" : "Not verified",
      explanation: isBangla ? "RideBD বিক্রেতার ফোন নম্বর যাচাই করেনি।" : "RideBD has not confirmed the seller’s phone number.",
    },
    {
      label: isBangla ? "পরিচয়" : "Identity",
      status: isBangla ? "পর্যালোচনা করা হয়নি" : "Not reviewed",
      explanation: isBangla ? "বিক্রেতার পরিচয় RideBD যাচাই করেনি।" : "The seller’s identity has not been checked by RideBD.",
    },
    {
      label: isBangla ? "কাগজপত্র" : "Documents",
      status: isBangla ? "RideBD পর্যালোচনা করেনি" : "Not reviewed by RideBD",
      explanation: isBangla ? "মালিকানা ও নিবন্ধনের কাগজপত্র যাচাই করা হয়নি।" : "Ownership and registration documents have not been reviewed.",
    },
    {
      label: isBangla ? "বাইক ইন্সপেকশন" : "Bike inspection",
      status: isBangla ? "সম্পন্ন হয়নি" : "Not completed",
      explanation: isBangla ? "RideBD বা স্বাধীন ইন্সপেক্টর এই বাইক পরীক্ষা করেননি।" : "Neither RideBD nor an independent inspector has inspected this bike.",
    },
  ];
  return (
    <section className="min-h-[70vh] bg-brand-canvas pb-24 md:pb-12">
      <div className="mx-auto max-w-[1700px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <button onClick={onNavigateBack} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark">
            <span className="inline-block rotate-180">→</span>
            {isBangla ? "বাইক খুঁজুন" : "Back to bikes"}
          </button>
          <a href="#report-listing" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand">
            <Flag size={15} /> {isBangla ? "বিজ্ঞাপন রিপোর্ট করুন" : "Report listing"}
          </a>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.8fr)]">
          <div className="space-y-6">
            <section aria-label={isBangla ? "বাইকের ছবি" : "Bike photo gallery"} className="overflow-hidden rounded-2xl border border-brand-line bg-white shadow-sm">
              <div className="relative aspect-[4/3] max-h-[560px] overflow-hidden bg-brand-canvas sm:aspect-[16/10]">
                <img src={bike.image} alt={`${bike.title} — ${isBangla ? "বিজ্ঞাপনের প্রিভিউ" : "illustrative listing"}`} className="h-full w-full object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-brand-ink shadow-sm">
                  {isBangla ? "প্রদর্শনমূলক বিজ্ঞাপন · সরাসরি অফার নয়" : "Illustrative listing · not a live offer"}
                </span>
                <span className="absolute bottom-4 right-4 rounded-lg bg-brand-ink/80 px-3 py-2 text-xs font-semibold text-white">
                  {isBangla ? "১টি ছবি" : "1 photo"}
                </span>
              </div>
              <div className="flex items-center gap-3 border-t border-brand-line p-3">
                <div className="h-14 w-20 overflow-hidden rounded-lg border-2 border-brand bg-brand-canvas">
                  <img src={bike.image} alt="" className="h-full w-full object-cover" />
                </div>
                <p className="text-xs text-brand-muted">
                  {isBangla ? "প্রদর্শনের জন্য একটি ছবি দেখানো হয়েছে।" : "One illustrative photo is shown."}
                </p>
              </div>
            </section>

            <section className="rounded-2xl border border-brand-line bg-white p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-canvas text-brand"><Bike size={18} /></span>
                <div>
                  <h2 className="font-bold">{isBangla ? "অবস্থার সারাংশ" : "Condition summary"}</h2>
                  <p className="mt-2 text-sm leading-6 text-brand-muted">
                    {isBangla
                      ? `বিক্রেতার দেওয়া অবস্থা: ${bike.condition}। RideBD এই বাইক পরীক্ষা করেনি। সিদ্ধান্তের আগে নিজে দেখে নিন বা স্বাধীন মেকানিক দিয়ে পরীক্ষা করান।`
                      : `Seller-provided condition: ${bike.condition}. RideBD has not inspected this bike. View it in person or ask an independent mechanic to assess it before deciding.`}
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-brand-line bg-white p-5 sm:p-6">
              <h2 className="text-lg font-extrabold tracking-[-0.02em]">{isBangla ? "বাইকের বিবরণ" : "Bike specifications"}</h2>
              <dl className="mt-4 grid gap-x-8 sm:grid-cols-2">
                {specifications.map(([label, value]) => (
                  <div key={label} className="flex items-start justify-between gap-3 border-t border-brand-line py-3">
                    <dt className="text-sm text-brand-muted">{label}</dt>
                    <dd className="text-right text-sm font-semibold text-brand-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="rounded-2xl border border-brand-line bg-white p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck size={19} className="mt-0.5 shrink-0 text-brand" />
                <div>
                  <h2 className="text-lg font-extrabold tracking-[-0.02em]">{isBangla ? "যাচাইয়ের অবস্থা" : "Verification status"}</h2>
                  <p className="mt-1 text-sm leading-6 text-brand-muted">
                    {isBangla ? "এই বিজ্ঞাপনের তথ্য প্রদর্শনমূলক। নিচের কোনো যাচাই সম্পন্ন হয়নি।" : "Listing details are illustrative. None of the checks below have been completed."}
                  </p>
                </div>
              </div>
              <ul className="mt-4 divide-y divide-brand-line">
                {verificationStates.map((item) => (
                  <li key={item.label} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div className="flex items-center gap-2">
                      <CircleHelp size={15} className="shrink-0 text-brand-muted" />
                      <span className="text-sm font-semibold">{item.label}</span>
                    </div>
                    <div className="sm:max-w-[62%] sm:text-right">
                      <p className="text-sm font-semibold text-brand-muted">{item.status}</p>
                      <p className="mt-0.5 text-xs leading-5 text-brand-muted">{item.explanation}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section id="safety" className="rounded-2xl border border-brand-line bg-brand-canvas p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <FileText size={18} className="mt-0.5 shrink-0 text-[#9A6700]" />
                <div>
                  <h2 className="font-bold">{isBangla ? "কোনো টাকা দেওয়ার আগে" : "Before you pay"}</h2>
                  <p className="mt-1 text-sm leading-6 text-brand-muted">
                    {isBangla
                      ? "বাইকটি সরাসরি দেখে নিন এবং মালিকানা ও নিবন্ধনের কাগজপত্র নিশ্চিত করুন। শুধু ছবির ভিত্তিতে টাকা পাঠাবেন না।"
                      : "Inspect the bike in person and confirm ownership and registration documents before paying. Don’t send money based only on listing photos."}
                  </p>
                </div>
              </div>
            </section>

            <section id="report-listing" className="flex flex-col justify-between gap-3 rounded-2xl border border-brand-line bg-white p-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-sm font-bold">{isBangla ? "এই বিজ্ঞাপনে সমস্যা দেখেছেন?" : "Something wrong with this listing?"}</h2>
                <p className="mt-1 text-xs text-brand-muted">{isBangla ? "রিপোর্ট এই ব্রাউজারে থাকবে; মডারেশন টিমে পাঠানো হবে না।" : "Reports stay in this browser and are not sent to moderation."}</p>
              </div>
              <button onClick={onReport} className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg border border-brand-line px-3 text-sm font-semibold text-brand hover:border-brand sm:self-auto">
                <Flag size={15} /> {isBangla ? "রিপোর্ট" : "Report"}
              </button>
            </section>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-6">
            <section className="rounded-2xl border border-brand-line bg-white p-5 shadow-sm sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand">{bike.brand} · {bike.year}</p>
              <h1 className="mt-2 text-2xl font-extrabold tracking-[-0.04em] sm:text-3xl">{bike.title}</h1>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-brand-muted"><MapPin size={15} /> {bike.location}</p>
              <p className="mt-5 text-3xl font-extrabold tracking-[-0.045em] text-brand-ink">{formatPrice(bike.price)}</p>
              <div className="mt-5 grid grid-cols-2 gap-2">
                {[
                  [isBangla ? "মাইলেজ" : "Mileage", bike.mileage],
                  [isBangla ? "ইঞ্জিন" : "Engine", `${bike.cc} cc`],
                  [isBangla ? "অবস্থা" : "Condition", bike.condition],
                  [isBangla ? "বিক্রেতা" : "Seller", bike.sellerType],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg bg-brand-canvas p-3">
                    <p className="text-[11px] text-brand-muted">{label}</p>
                    <p className="mt-1 text-sm font-bold">{value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-brand-line p-4">
                <p className="text-sm font-bold">{isBangla ? `বিক্রেতা · ${bike.seller}` : `Seller · ${bike.seller}`}</p>
                <p className="mt-1 text-xs leading-5 text-brand-muted">
                  {isBangla ? "এই বিজ্ঞাপনে বিক্রেতার যোগাযোগের তথ্য নেই।" : "Seller contact details are not available on this listing."}
                </p>
                <div className="mt-4 grid gap-2">
                  <button onClick={() => onContact("call")} className="btn h-11 min-h-0 border-0 bg-brand text-white hover:bg-brand-dark">
                    <Phone size={16} /> {isBangla ? "বিক্রেতাকে কল করুন" : "Call seller"}
                  </button>
                  <button onClick={() => onContact("message")} className="btn h-11 min-h-0 border border-brand-line bg-white text-brand hover:bg-brand-canvas">
                    <MessageCircle size={16} /> {isBangla ? "বিক্রেতাকে মেসেজ করুন" : "Message seller"}
                  </button>
                </div>
              </div>

              <div id="inspection" className="mt-4 rounded-xl bg-brand-canvas p-4">
                <p className="text-sm font-bold">{isBangla ? "স্বাধীন ইন্সপেকশন" : "Independent inspection"}</p>
                <p className="mt-1 text-xs leading-5 text-brand-muted">
                  {isBangla ? "ইচ্ছা করলে নিজে থেকে স্বাধীন ইন্সপেক্টরের ব্যবস্থা করুন।" : "Arrange an independent inspector yourself if you want an expert assessment."}
                </p>
                <button onClick={onBookInspection} className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-brand-line bg-white px-3 text-sm font-semibold text-brand hover:border-brand">
                  <ClipboardCheck size={16} /> {isBangla ? "ইন্সপেকশন বুক করুন" : "Book independent inspection"}
                </button>
              </div>
              <div className="mt-4 grid gap-2">
                <button onClick={onReserve} className="btn h-11 min-h-0 border border-brand-line bg-white text-brand hover:border-brand hover:bg-brand-canvas">
                  <CalendarDays size={16} /> {isBangla ? "রিজার্ভের অনুরোধ" : "Request a reservation"}
                </button>
                <button onClick={onCheckout} className="btn h-12 min-h-0 border-0 bg-brand text-white hover:bg-brand-dark">
                  <Bike size={16} /> {isBangla ? "এই বাইকটি কিনুন" : "Purchase this bike"}
                </button>
              </div>
              <p className="mt-4 text-center text-[11px] leading-5 text-brand-muted">
                {isBangla ? "RideBD পেমেন্ট পরিচালনা করে না এবং বাইকের অবস্থা নিশ্চিত করে না।" : "RideBD does not handle payments or guarantee the bike’s condition."}
              </p>
            </section>
          </aside>
        </div>

        {relatedBikes.length > 0 && (
          <section className="mt-10">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand">{isBangla ? "আরও বাইক" : "More bikes"}</p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-[-0.035em]">{isBangla ? "আপনার পছন্দ হতে পারে" : "You may also like"}</h2>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedBikes.map((relatedBike) => (
                <ListingCard
                  key={relatedBike.id}
                  bike={relatedBike}
                  isFavorite={favorites.includes(relatedBike.id)}
                  onFavorite={onFavorite}
                  onOpen={onOpenBike}
                  language={isBangla ? "bn" : "en"}
                />
              ))}
            </div>
          </section>
        )}
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-brand-line bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(24,35,33,0.08)] md:hidden">
        <button onClick={() => onContact("call")} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand px-3 text-sm font-bold text-white">
          <Phone size={16} /> {isBangla ? "কল করুন" : "Call seller"}
        </button>
        <button onClick={() => onContact("message")} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-brand-line bg-white px-3 text-sm font-bold text-brand">
          <MessageCircle size={16} /> {isBangla ? "মেসেজ" : "Message seller"}
        </button>
      </div>
    </section>
  );
}

function InspectionPage({ isBangla, onNavigateHome, selectedBike }) {
  const [submitted, setSubmitted] = useState(false);
  const [booking, setBooking] = useState({
    bike: selectedBike?.title || "",
    date: "",
    time: "",
    district: "",
    location: "",
    contact: "",
  });
  const [errors, setErrors] = useState({});
  const [requestLoading, setRequestLoading] = useState(false);

  useEffect(() => {
    if (selectedBike) setBooking((current) => ({ ...current, bike: selectedBike.title }));
  }, [selectedBike]);

  const update = (field, value) => {
    setBooking((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!booking.bike) nextErrors.bike = "Choose a bike";
    if (!booking.date) nextErrors.date = "Choose a preferred date";
    else if (booking.date < new Date().toISOString().slice(0, 10)) nextErrors.date = "Choose today or a future date";
    if (!booking.time) nextErrors.time = "Choose a preferred time";
    if (!booking.district) nextErrors.district = "Choose a district";
    if (!booking.location.trim()) nextErrors.location = "Add a meeting area";
    if (!booking.contact.trim()) {
      nextErrors.contact = "Add a Bangladesh phone number or email";
    } else {
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.contact.trim());
      if (!isValidBangladeshPhone(booking.contact) && !validEmail) nextErrors.contact = "Enter a valid Bangladesh number or email";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setRequestLoading(true);
      window.setTimeout(() => {
        setRequestLoading(false);
        setSubmitted(true);
      }, 500);
    }
  };

  const checklist = [
    ["Engine", "Starting, idle, smoke, leaks, unusual sounds"],
    ["Brakes", "Lever feel, stopping, pads and brake fluid"],
    ["Tyres", "Tread, age, sidewalls and pressure"],
    ["Lights & electrics", "Headlight, indicators, horn and battery"],
    ["Suspension", "Fork seals, rear shocks and handling"],
    ["Visible damage", "Frame, panels, rust and signs of repair"],
    ["Test-ride observations", "Gear changes, vibration and steering"],
  ];

  return (
    <section className="min-h-[70vh] bg-brand-canvas pb-16">
      <div className="mx-auto max-w-[1700px] px-4 py-8 sm:px-6 lg:px-8">
        <button onClick={onNavigateHome} className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark">
          <span className="inline-block rotate-180">→</span>
          {isBangla ? "হোমপেজ" : "Home"}
        </button>

        <div className="grid items-end gap-6 rounded-2xl border border-brand-line bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">Independent motorcycle inspection</p>
            <h1 className="mt-2 max-w-2xl text-3xl font-extrabold leading-tight tracking-[-0.045em] sm:text-[44px]">
              Inspection &amp; buying safely
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-brand-muted sm:text-base">
              An independent mechanic can inspect a bike by appointment. The report is informational only—it is not a guarantee or legal certification.
            </p>
          </div>
          <a href="#book-inspection" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white hover:bg-brand-dark">
            <ClipboardCheck size={17} /> Book an inspection
          </a>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
          <section className="rounded-2xl border border-brand-line bg-white p-5 sm:p-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">What is checked</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.035em]">Practical inspection checklist</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {checklist.map(([title, copy]) => (
                <article key={title} className="rounded-xl border border-brand-line bg-brand-canvas p-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-brand"><Check size={14} /></span>
                    <div>
                      <h3 className="text-sm font-bold">{title}</h3>
                      <p className="mt-1 text-xs leading-5 text-brand-muted">{copy}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <aside className="rounded-2xl border border-brand-line bg-white p-5 sm:p-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">Simple process</p>
            <h2 className="mt-2 text-xl font-extrabold tracking-[-0.03em]">How it works</h2>
            <ol className="mt-5 space-y-4">
              {[
                ["1", "Choose a bike", "Select the listing you want assessed."],
                ["2", "Choose time & location", "Pick an area and preferred appointment."],
                ["3", "Confirm appointment", "Submit your request and wait for confirmation."],
                ["4", "Receive the report", "Use the findings as decision support."],
              ].map(([number, title, copy]) => (
                <li key={number} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-canvas text-xs font-bold text-brand">{number}</span>
                  <div>
                    <p className="text-sm font-bold">{title}</p>
                    <p className="mt-0.5 text-xs leading-5 text-brand-muted">{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 rounded-lg bg-[#FFF4D6] px-3 py-3 text-xs leading-5 text-[#7A5200]">
              Appointment requests are not sent from this page. Provider availability and appointment times are not confirmed.
            </p>
          </aside>
        </div>

        <section id="book-inspection" className="mt-8 grid gap-5 lg:grid-cols-[minmax(320px,0.85fr)_minmax(0,1.15fr)]">
          <div className="rounded-2xl border border-brand-line bg-white p-5 sm:p-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">Inspection booking</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.035em]">{submitted ? "Request received" : "Choose an appointment"}</h2>
            {submitted ? (
              <div className="mt-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E7F4EC] text-[#247A54]"><Check size={23} /></span>
                <p className="mt-4 text-sm leading-6 text-brand-muted">
                  This request was saved in this browser only. It is not a confirmed appointment and no mechanic has been booked.
                </p>
                <dl className="mt-5 divide-y divide-brand-line rounded-xl border border-brand-line">
                  {[
                    ["Bike", booking.bike],
                    ["Preferred date", booking.date],
                    ["Preferred time", booking.time],
                    ["Location", `${booking.location}, ${booking.district}`],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4 px-4 py-3">
                      <dt className="text-xs text-brand-muted">{label}</dt>
                      <dd className="text-right text-xs font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
                <button type="button" onClick={() => setSubmitted(false)} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg border border-brand-line px-4 text-sm font-semibold text-brand hover:border-brand">
                  Make another request
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-5 space-y-4">
                <label className="form-control gap-1.5">
                  <span className="text-xs font-semibold">Bike to inspect</span>
                  <select value={booking.bike} onChange={(event) => update("bike", event.target.value)} className="select select-bordered h-11 min-h-0 w-full border-brand-line bg-white text-sm">
                    <option value="">Choose a bike</option>
                    {bikes.map((bike) => <option key={bike.id} value={bike.title}>{bike.title} · {bike.location}</option>)}
                  </select>
                  {errors.bike && <span className="text-xs text-[#B42318]">{errors.bike}</span>}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="form-control gap-1.5">
                    <span className="text-xs font-semibold">Preferred date</span>
                    <input type="date" min={new Date().toISOString().slice(0, 10)} value={booking.date} onChange={(event) => update("date", event.target.value)} className="input input-bordered h-11 w-full border-brand-line bg-white text-sm" />
                    {errors.date && <span className="text-xs text-[#B42318]">{errors.date}</span>}
                  </label>
                  <label className="form-control gap-1.5">
                    <span className="text-xs font-semibold">Preferred time</span>
                    <select value={booking.time} onChange={(event) => update("time", event.target.value)} className="select select-bordered h-11 min-h-0 w-full border-brand-line bg-white text-sm">
                      <option value="">Choose time</option>
                      <option>09:00–11:00</option>
                      <option>11:00–13:00</option>
                      <option>14:00–16:00</option>
                      <option>16:00–18:00</option>
                    </select>
                    {errors.time && <span className="text-xs text-[#B42318]">{errors.time}</span>}
                  </label>
                </div>
                <label className="form-control gap-1.5">
                  <span className="text-xs font-semibold">Location / district</span>
                  <select value={booking.district} onChange={(event) => update("district", event.target.value)} className="select select-bordered h-11 min-h-0 w-full border-brand-line bg-white text-sm">
                    <option value="">Choose district</option>
                    <option>Dhaka</option>
                    <option>Chattogram</option>
                    <option>Sylhet</option>
                    <option>Rajshahi</option>
                    <option>Khulna</option>
                  </select>
                  {errors.district && <span className="text-xs text-[#B42318]">{errors.district}</span>}
                </label>
                <label className="form-control gap-1.5">
                  <span className="text-xs font-semibold">Meeting area</span>
                  <input value={booking.location} onChange={(event) => update("location", event.target.value)} placeholder="e.g. Dhanmondi, nearby public area" className="input input-bordered h-11 w-full border-brand-line bg-white text-sm" />
                  {errors.location && <span className="text-xs text-[#B42318]">{errors.location}</span>}
                </label>
                <label className="form-control gap-1.5">
                  <span className="text-xs font-semibold">Buyer contact</span>
                  <input value={booking.contact} onChange={(event) => update("contact", event.target.value)} placeholder="01712 345678 or name@example.com" autoComplete="tel email" className="input input-bordered h-11 w-full border-brand-line bg-white text-sm" />
                  {errors.contact && <span className="text-xs text-[#B42318]">{errors.contact}</span>}
                </label>
                <div className="rounded-xl border border-brand-line bg-brand-canvas p-4">
                  <p className="text-xs font-bold">Fee disclosure</p>
                  <p className="mt-1 text-xs leading-5 text-brand-muted">Price: To be confirmed by the independent provider. No payment is collected here.</p>
                </div>
                <p className="flex items-start gap-2 text-[11px] leading-5 text-brand-muted">
                  <ShieldCheck size={14} className="mt-0.5 shrink-0 text-brand" />
                  Your contact details are used only for this booking request. We do not ask for bank details, passwords or identity-document images here.
                </p>
                <button type="submit" disabled={requestLoading} aria-busy={requestLoading} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60">
                  {requestLoading ? "Submitting request…" : "Request appointment"} {requestLoading ? <span className="loading loading-spinner loading-xs" /> : <ArrowRight size={16} />}
                </button>
              </form>
            )}
          </div>

          <aside className="rounded-2xl border border-brand-line bg-white p-5 sm:p-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">Ownership transfer</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.035em]">Before or after the sale</h2>
            <p className="mt-2 text-sm leading-6 text-brand-muted">Use this as an informational checklist. RideBD does not complete the official ownership transfer.</p>
            <div className="mt-5 space-y-3">
              {[
                ["Match the details", "Confirm the bike and registration details match the seller’s paperwork."],
                ["Review ownership papers", "Inspect the original documents and any relevant transfer records."],
                ["Follow current BRTA steps", "Check the latest requirements, forms and fees with the official authority."],
                ["Keep a payment record", "Keep a dated sales record and transfer-related receipts."],
                ["Update insurance and address", "Ask the insurer and relevant authority about required updates."],
              ].map(([title, copy], index) => (
                <article key={title} className="flex gap-3 rounded-xl border border-brand-line p-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-canvas text-xs font-bold text-brand">{index + 1}</span>
                  <div>
                    <h3 className="text-sm font-bold">{title}</h3>
                    <p className="mt-1 text-xs leading-5 text-brand-muted">{copy}</p>
                  </div>
                </article>
              ))}
            </div>
            <a
              href="https://brta.gov.bd/"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand hover:text-brand-dark"
            >
              Check current BRTA requirements <ArrowUpRight size={15} />
            </a>
            <p className="mt-3 text-[11px] leading-5 text-brand-muted">Official requirements and fees can change. Confirm them directly with BRTA before acting.</p>
          </aside>
        </section>
      </div>
    </section>
  );
}

const riderGuidance = [
  {
    title: "Compare the details",
    copy: "Compare make, model, year, mileage, condition, and asking price before arranging a viewing.",
    titleBn: "তথ্য তুলনা করুন",
    copyBn: "দেখা করার আগে কোম্পানি, মডেল, বছর, মাইলেজ, অবস্থা ও দাম তুলনা করুন।",
  },
  {
    title: "Ask the seller",
    copy: "Ask about service history, known issues, ownership, and which documents you can review in person.",
    titleBn: "বিক্রেতাকে প্রশ্ন করুন",
    copyBn: "সার্ভিসের ইতিহাস, সমস্যা, মালিকানা ও সরাসরি কোন কাগজপত্র দেখা যাবে তা জেনে নিন।",
  },
  {
    title: "Inspect before deciding",
    copy: "View the bike in person and consider an independent mechanic. An inspection report is informational, not a guarantee.",
    titleBn: "সিদ্ধান্তের আগে পরীক্ষা করুন",
    copyBn: "সরাসরি বাইক দেখুন এবং চাইলে স্বাধীন মেকানিক নিন। ইন্সপেকশন রিপোর্ট তথ্যের জন্য, নিশ্চয়তা নয়।",
  },
  {
    title: "Meet safely",
    copy: "Arrange to meet in a familiar public place during daylight and bring someone you trust if possible.",
    titleBn: "নিরাপদে দেখা করুন",
    copyBn: "দিনের আলোয় পরিচিত জনসমাগমপূর্ণ স্থানে দেখা করুন এবং সম্ভব হলে বিশ্বস্ত কাউকে সঙ্গে নিন।",
  },
  {
    title: "Confirm the paperwork",
    copy: "Check ownership and registration documents directly, then confirm current transfer steps with BRTA.",
    titleBn: "কাগজপত্র নিশ্চিত করুন",
    copyBn: "মালিকানা ও নিবন্ধনের কাগজপত্র সরাসরি মিলিয়ে নিন এবং BRTA-তে বর্তমান ট্রান্সফার ধাপ নিশ্চিত করুন।",
  },
];

function HowItWorksPage({ isBangla, onNavigateHome, onBrowse, onSell, onInspection }) {
  const steps = isBangla
    ? [
        ["বাইক খুঁজুন", "ব্র্যান্ড, বাজেট, মডেল ও অবস্থান অনুযায়ী বিজ্ঞাপনের তথ্য তুলনা করুন। এখানে প্রদর্শিত তথ্য বাস্তব অফার নয়।"],
        ["বিক্রেতার সঙ্গে কথা বলুন", "বাইকের অবস্থা ও কাগজপত্র সম্পর্কে প্রশ্ন করুন। নিরাপদ, জনসমাগমপূর্ণ স্থানে সরাসরি দেখার সময় ঠিক করুন।"],
        ["বাইক ও কাগজপত্র যাচাই করুন", "সিদ্ধান্তের আগে নিজে বাইক পরীক্ষা করুন অথবা চাইলে বিশ্বস্ত মেকানিক/স্বাধীন ইন্সপেক্টর নিন। মালিকানা ও নিবন্ধনের কাগজপত্র মিলিয়ে দেখুন।"],
        ["নিজে সিদ্ধান্ত নিন", "দাম ও পরবর্তী পদক্ষেপ ক্রেতা-বিক্রেতা সরাসরি ঠিক করেন। RideBD পেমেন্ট বা এসক্রো পরিচালনা করে না।"],
      ]
    : [
        ["Find a bike", "Compare listing details by make, budget, model, and location. Listings shown here are illustrative, not live offers."],
        ["Talk with the seller", "Ask about the bike’s condition and paperwork, then arrange to view it in a safe, public place."],
        ["Check the bike and documents", "Inspect it yourself or bring a trusted mechanic or independent inspector. Review ownership and registration documents."],
        ["Make your own decision", "Buyers and sellers agree on the price and next steps directly. RideBD does not process payments or provide escrow."],
      ];
  const policies = isBangla
    ? [
        ["প্রদর্শনমূলক বিজ্ঞাপন", "এখানে দেখানো বিজ্ঞাপনের তথ্য বাস্তব অফার নয়।"],
        ["লেনদেন ও পেমেন্ট", "RideBD ক্রেতা ও বিক্রেতাকে যুক্ত করে; পেমেন্ট, ডিপোজিট বা এসক্রো পরিচালনা করে না।"],
        ["যাচাই ও ইন্সপেকশন", "RideBD কোনো বাইক, বিক্রেতা বা কাগজপত্র যাচাই করেছে বা ইন্সপেকশন করেছে—এমন দাবি করে না। ইন্সপেকশন ঐচ্ছিক এবং স্বাধীনভাবে ব্যবস্থা করতে হয়।"],
        ["নিরাপদে দেখা করুন", "সম্ভব হলে দিনের আলোয় পরিচিত, জনসমাগমপূর্ণ স্থানে দেখা করুন। শুধু ছবি বা বার্তার ভিত্তিতে ডিপোজিট পাঠাবেন না।"],
      ]
    : [
        ["Illustrative listings", "Listings shown here are not live offers. Rider guidance is informational and is not a customer review."],
        ["Direct transactions only", "RideBD connects buyers and sellers but does not process payments, hold deposits, or provide escrow."],
        ["No verification or inspection", "RideBD does not claim to verify bikes, sellers, or paperwork, or to have inspected a bike. Inspections are optional and arranged independently."],
        ["Meet and inspect safely", "Choose a familiar public place and meet in daylight when possible. Never send a deposit based only on messages or photos."],
      ];

  return (
    <section className="min-h-[70vh] bg-brand-canvas">
      <div className="mx-auto max-w-[1700px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <button onClick={onNavigateHome} className="mb-5 text-sm font-semibold text-brand hover:text-brand-dark">
          <span className="mr-1 inline-block rotate-180">→</span>{isBangla ? "হোমপেজ" : "Home"}
        </button>
        <header className="max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">{isBangla ? "রাইডবিড গাইড" : "THE RIDEBD GUIDE"}</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.045em] sm:text-4xl">{isBangla ? "যেভাবে RideBD কাজ করে" : "How RideBD works"}</h1>
          <p className="mt-3 text-sm leading-6 text-brand-muted sm:text-base sm:leading-7">
            {isBangla
              ? "নিজের গতিতে বাইক খুঁজুন, বিক্রেতার সঙ্গে কথা বলুন এবং তথ্য জেনে সিদ্ধান্ত নিন। কেনাবেচার আগে নিচের ধাপ ও নীতিগুলো পড়ুন।"
              : "Explore at your own pace, speak directly with a seller, and make an informed decision. Review these steps and policies before you buy or sell."}
          </p>
        </header>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map(([title, copy], index) => (
            <article key={title} className="rounded-2xl border border-brand-line bg-white p-5 shadow-sm sm:p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-canvas text-sm font-extrabold text-brand">{String(index + 1).padStart(2, "0")}</span>
              <h2 className="mt-4 text-base font-bold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-brand-muted">{copy}</p>
            </article>
          ))}
        </div>

        <section className="mt-8 rounded-2xl border border-brand-line bg-white p-5 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-canvas text-brand"><ShieldCheck size={21} /></span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand">{isBangla ? "কেনার আগে যাচাই করুন" : "BEFORE YOU DECIDE"}</p>
              <h2 className="mt-1 text-xl font-extrabold tracking-[-0.03em]">{isBangla ? "নিরাপত্তা ও কাগজপত্র" : "Safety and paperwork"}</h2>
            </div>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl bg-brand-canvas p-4 sm:p-5">
              <h3 className="text-sm font-bold">{isBangla ? "বাইকটি সরাসরি দেখুন" : "See the bike in person"}</h3>
              <p className="mt-2 text-sm leading-6 text-brand-muted">
                {isBangla
                  ? "সম্ভব হলে দিনের আলোয় জনসমাগমপূর্ণ স্থানে দেখা করুন। বাইকটি চালু করে দেখুন এবং চাইলে বিশ্বস্ত মেকানিকের সহায়তা নিন।"
                  : "Meet in a public place and in daylight when possible. Check the bike in person, and bring a trusted mechanic if you wish."}
              </p>
            </div>
            <div className="rounded-xl bg-brand-canvas p-4 sm:p-5">
              <h3 className="text-sm font-bold">{isBangla ? "মালিকানা ও নিবন্ধন মিলিয়ে নিন" : "Review ownership and registration"}</h3>
              <p className="mt-2 text-sm leading-6 text-brand-muted">
                {isBangla
                  ? "বিক্রেতার দেওয়া কাগজপত্র নিজে পরীক্ষা করুন এবং বর্তমান স্থানান্তর-সংক্রান্ত নির্দেশনার জন্য BRTA-এর তথ্য দেখুন।"
                  : "Review the documents yourself and check current transfer guidance with the Bangladesh Road Transport Authority (BRTA)."}
              </p>
              <a href="https://brta.gov.bd/" target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-brand hover:text-brand-dark">
                {isBangla ? "BRTA-এর তথ্য দেখুন" : "Visit BRTA guidance"} <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </section>

        <section className="mt-8" aria-labelledby="how-policies-heading">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">{isBangla ? "স্বচ্ছতার নীতি" : "TRANSPARENCY"}</p>
          <h2 id="how-policies-heading" className="mt-2 text-2xl font-extrabold tracking-[-0.04em]">{isBangla ? "RideBD-এর নীতিগুলো জানুন" : "Know the marketplace policies"}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {policies.map(([title, copy]) => (
              <article key={title} className="rounded-2xl border border-brand-line bg-white p-5">
                <h3 className="text-sm font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-muted">{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-brand-dark p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <h2 className="text-lg font-bold">{isBangla ? "পরবর্তী ধাপের জন্য প্রস্তুত?" : "Ready for your next step?"}</h2>
            <p className="mt-1 text-sm text-white/75">{isBangla ? "বাইকের তথ্য দেখুন অথবা স্বাধীন ইন্সপেকশন সম্পর্কে জানুন।" : "Explore listing details or learn about optional independent inspection."}</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button onClick={onBrowse} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-brand-dark hover:bg-brand-canvas">
              {isBangla ? "বাইক দেখুন" : "Browse bikes"} <ArrowRight size={15} />
            </button>
            <button onClick={onInspection} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/30 px-4 text-sm font-bold text-white hover:border-white">
              {isBangla ? "ইন্সপেকশন" : "Inspection"} <ArrowRight size={15} />
            </button>
            <button onClick={onSell} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/30 px-4 text-sm font-bold text-white hover:border-white">
              {isBangla ? "বাইক বিক্রি করুন" : "Sell your bike"} <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection({ isBangla }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  const moveTo = (direction) => {
    setActiveIndex((current) => (current + direction + riderGuidance.length) % riderGuidance.length);
  };

  useEffect(() => {
    if (isPaused || isInteracting || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % riderGuidance.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused, isInteracting]);

  return (
    <section
      className="testimonial-section overflow-hidden border-y border-brand-line bg-brand-canvas"
      aria-label={isBangla ? "বাইক কেনার পরামর্শ" : "Motorcycle buying guidance"}
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocus={() => setIsInteracting(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsInteracting(false);
      }}
    >
      <div className="mx-auto max-w-[1700px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-brand">
            <Quote size={14} /> {isBangla ? "বাইক কেনার পরামর্শ" : "Buying guidance"}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.045em] text-brand-ink sm:text-4xl">
            {isBangla ? "ভেবে-চিন্তে পরের বাইকটি বেছে নিন" : "Make a more informed choice"}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-brand-muted sm:text-base">
            {isBangla
              ? "বিজ্ঞাপনের তথ্য বর্তমানে প্রদর্শনমূলক; এগুলো বাস্তব বিক্রির অফার নয়।"
              : "Listings currently shown are illustrative and are not live offers."}
          </p>
        </div>

        <div className="testimonial-stage mx-auto mt-9" aria-live="off">
          {[-2, -1, 0, 1, 2].map((offset) => {
            const guidance = riderGuidance[(activeIndex + offset + riderGuidance.length) % riderGuidance.length];
            const isCenter = offset === 0;
            return (
              <article
                key={guidance.title}
                className={`testimonial-card ${isCenter ? "testimonial-card--active" : ""}`}
                data-offset={offset}
                aria-hidden={!isCenter}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="testimonial-quote-mark" aria-hidden="true"><Quote size={isCenter ? 25 : 18} /></span>
                  {Math.abs(offset) < 2 && (
                    <span className="rounded-full border border-current/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] opacity-75">
                      {isBangla ? "নিরাপদ কেনাকাটা" : "RideBD guide"}
                    </span>
                  )}
                </div>
                <p className="testimonial-quote mt-5">
                  {isBangla ? guidance.copyBn : guidance.copy}
                </p>
                <div className="testimonial-author mt-auto flex items-center gap-3 pt-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-amber text-sm font-extrabold text-brand-ink"><Bike size={18} /></span>
                  <span className="block min-w-0 truncate text-sm font-bold">{isBangla ? guidance.titleBn : guidance.title}</span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-7 flex items-center justify-center gap-3">
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-line bg-white text-brand transition hover:border-brand hover:text-brand-dark"
            onClick={() => moveTo(-1)}
            aria-label={isBangla ? "আগের গল্প" : "Previous story"}
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex items-center gap-1.5" role="group" aria-label={isBangla ? "গল্প নির্বাচন" : "Choose a story"}>
            {riderGuidance.map((guidance, index) => (
              <button
                key={guidance.title}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`testimonial-dot ${activeIndex === index ? "testimonial-dot--active" : ""}`}
                aria-label={isBangla ? `গল্প ${index + 1}` : `Story ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
              />
            ))}
          </div>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-line bg-white text-brand transition hover:border-brand hover:text-brand-dark"
            onClick={() => moveTo(1)}
            aria-label={isBangla ? "পরের গল্প" : "Next story"}
          >
            <ChevronRight size={18} />
          </button>
          <button
            type="button"
            className="ml-1 flex h-11 w-11 items-center justify-center rounded-full bg-brand-dark text-white transition hover:bg-brand"
            onClick={() => {
              if (isPaused) {
                setIsPaused(false);
                setIsInteracting(false);
              } else {
                setIsPaused(true);
              }
            }}
            aria-label={isPaused ? (isBangla ? "স্বয়ংক্রিয় স্লাইড চালু করুন" : "Play automatic slides") : (isBangla ? "স্বয়ংক্রিয় স্লাইড থামান" : "Pause automatic slides")}
          >
            {isPaused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
          </button>
        </div>
      </div>
    </section>
  );
}

function getBikeFromUrl() {
  const bikeId = Number(new URLSearchParams(window.location.search).get("id"));
  return bikes.find((bike) => bike.id === bikeId) || null;
}

function getPageFromUrl() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("page") === "auth") return "auth";
  if (params.get("page") === "results") return "results";
  if (params.get("page") === "how") return "how";
  if (params.get("page") === "detail" && getBikeFromUrl()) return "detail";
  if (params.get("page") === "inspection") return "inspection";
  if (params.get("page") === "reservation" && getBikeFromUrl()) return "reservation";
  if (params.get("page") === "checkout" && getBikeFromUrl()) return "checkout";
  return "home";
}

function setMetaTag(attribute, value, content) {
  let tag = document.head.querySelector(`meta[${attribute}="${value}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, value);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function getActiveNavFromUrl() {
  const currentPage = getPageFromUrl();
  if (currentPage === "results" || currentPage === "detail" || currentPage === "reservation" || currentPage === "checkout") return "buy";
  if (currentPage === "inspection") return "inspection";
  if (currentPage === "how") return "how";
  if (window.location.hash === "#inspection") return "inspection";
  if (window.location.hash === "#how-it-works") return "how";
  return "";
}

function NewsletterForm({ isBangla }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const subscribe = async (event) => {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ email }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Newsletter signup is temporarily unavailable.");
      setEmail("");
      setStatus("success");
      setMessage(isBangla ? "ধন্যবাদ! আপনি RideBD আপডেটের তালিকায় যুক্ত হয়েছেন।" : "Thanks! You’re on the RideBD updates list.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Newsletter signup is temporarily unavailable. Please try again.");
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 sm:p-6">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)] lg:items-center lg:gap-8">
        <div>
          <h2 className="text-lg font-bold">{isBangla ? "RideBD আপডেট পান" : "Stay in the loop"}</h2>
          <p className="mt-1 text-sm leading-6 text-white/70">
            {isBangla ? "নতুন বাইক, রাইডারদের পরামর্শ ও RideBD-এর খবর পান।" : "Get new listings, practical rider tips, and RideBD news."}
          </p>
        </div>
        <form onSubmit={subscribe} className="min-w-0">
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="min-w-0 flex-1">
              <span className="sr-only">{isBangla ? "আপনার ইমেইল ঠিকানা" : "Your email address"}</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                maxLength={254}
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={isBangla ? "আপনার ইমেইল ঠিকানা" : "Enter your email"}
                className="h-12 w-full rounded-lg border border-white/15 bg-white px-4 text-sm text-brand-ink outline-none placeholder:text-brand-muted focus-visible:ring-2 focus-visible:ring-brand-amber"
              />
            </label>
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-amber px-5 text-sm font-bold text-brand-ink transition hover:bg-[#ffc55f] disabled:cursor-wait disabled:opacity-70"
            >
              {status === "submitting"
                ? (isBangla ? "যুক্ত করা হচ্ছে…" : "Joining…")
                : (isBangla ? "সাইন আপ" : "Sign me up")}
              {status !== "submitting" && <ArrowRight size={16} />}
            </button>
          </div>
          <p role={status === "error" ? "alert" : "status"} aria-live="polite" className={`mt-2 min-h-5 text-xs leading-5 ${status === "error" ? "text-red-200" : "text-white/65"}`}>
            {message || (isBangla ? "সাইন আপ করলে RideBD-এর খবর ও আপডেট পেতে সম্মতি দিচ্ছেন।" : "By signing up, you agree to receive RideBD news and updates.")}
          </p>
        </form>
      </div>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState("en");
  const [page, setPage] = useState(getPageFromUrl);
  const [heroImageIndex, setHeroImageIndex] = useState(0);
  const [activeNav, setActiveNav] = useState(getActiveNavFromUrl);
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("Anywhere in Bangladesh");
  const [brand, setBrand] = useState("All bikes");
  const [browseBrand, setBrowseBrand] = useState("All companies");
  const [resultsPage, setResultsPage] = useState(1);
  const [minimumPrice, setMinimumPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("Any price");
  const [modelYear, setModelYear] = useState("Any year");
  const [engineCapacity, setEngineCapacity] = useState("Any cc");
  const [maxMileage, setMaxMileage] = useState("Any mileage");
  const [conditionFilter, setConditionFilter] = useState("Any condition");
  const [sellerTypeFilter, setSellerTypeFilter] = useState("All sellers");
  const [sort, setSort] = useState("Recommended");
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem("ridebd_favorites") || "[]");
      return Array.isArray(saved) ? saved.filter((id) => Number.isInteger(id)) : [];
    } catch {
      return [];
    }
  });
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);
  const [authUser, setAuthUser] = useState(null);
  const [buyerAction, setBuyerAction] = useState(null);
  const [compareIds, setCompareIds] = useState([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [selectedBike, setSelectedBike] = useState(getBikeFromUrl);
  const [showPostModal, setShowPostModal] = useState(false);
  const [pendingSellRedirect, setPendingSellRedirect] = useState(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [postSubmitted, setPostSubmitted] = useState(false);
  const [toast, setToast] = useState("");
  const [resultsStatus, setResultsStatus] = useState("ready");
  const isBangla = language === "bn";

  useEffect(() => {
    const bikeName = selectedBike?.title;
    const pageMetadata = {
      home: {
        title: "Find Used Motorcycles in Bangladesh",
        description: "Explore RideBD's illustrative motorcycle listings across Bangladesh. Compare bikes by make, budget, and location, and learn how to buy and sell safely.",
      },
      results: {
        title: "Browse Used Motorcycles",
        description: "Browse illustrative used motorcycle listings across Bangladesh. Compare makes, prices, locations, and specifications on RideBD.",
      },
      detail: {
        title: bikeName ? `${bikeName} Used Motorcycle Listing` : "Used Motorcycle Details",
        description: selectedBike
          ? `Explore the illustrative ${bikeName} listing in ${selectedBike.location}, including its ${selectedBike.year} model year, ${selectedBike.cc} cc engine, and asking price of ${formatPrice(selectedBike.price)}.`
          : "Review used motorcycle listing details and buying information on RideBD.",
      },
      how: {
        title: "How RideBD Works",
        description: "Learn how to browse motorcycle listings, contact sellers, arrange an inspection, and complete a safe in-person purchase with RideBD.",
      },
      inspection: {
        title: "Independent Motorcycle Inspection",
        description: "Arrange an independent motorcycle inspection in Bangladesh and review the checks to consider before buying a used bike.",
      },
      reservation: {
        title: bikeName ? `Request a ${bikeName} Reservation` : "Request a Bike Reservation",
        description: "Review reservation request details on RideBD. Requests are illustrative and do not reserve a motorcycle or notify its seller.",
      },
      checkout: {
        title: bikeName ? `${bikeName} Purchase Request` : "Motorcycle Purchase Request",
        description: "Review an illustrative motorcycle purchase request on RideBD. No payment is processed and no order is confirmed.",
      },
      auth: {
        title: "Sign In or Create an Account",
        description: "Sign in to your RideBD account or create one to continue browsing and managing motorcycle listings.",
      },
    };
    const metadata = pageMetadata[page] || pageMetadata.home;
    const title = `${metadata.title} | RideBD`;

    document.title = title;
    setMetaTag("name", "description", metadata.description);
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", metadata.description);
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", metadata.description);
    setMetaTag("name", "robots", ["auth", "reservation", "checkout"].includes(page) ? "noindex, nofollow" : "index, follow");
  }, [page, selectedBike]);

  useEffect(() => {
    if (page !== "home") return undefined;

    const intervalId = window.setInterval(() => {
      setHeroImageIndex((currentIndex) => (currentIndex + 1) % heroImages.length);
    }, 10000);

    return () => window.clearInterval(intervalId);
  }, [page]);

  const requiresAuthentication = AUTH_REQUIRED_PAGES.has(page) || showPostModal;
  const activeNavKey = showPostModal
    ? "sell"
    : page === "results" || page === "detail" || page === "reservation" || page === "checkout"
      ? "buy"
      : activeNav;
  const desktopNavClass = (navKey) =>
    `relative whitespace-nowrap py-2 text-sm transition after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand after:transition-transform ${
      activeNavKey === navKey
        ? "font-bold text-brand after:scale-x-100"
        : "font-medium text-brand-muted after:scale-x-0 hover:text-brand"
    }`;
  const mobileNavClass = (navKey) =>
    `block rounded-lg px-3 py-2.5 text-sm font-semibold ${
      activeNavKey === navKey ? "bg-brand-canvas text-brand" : "text-brand-muted"
    }`;

  useEffect(() => {
    let active = true;
    fetch("/api/auth/session", { credentials: "same-origin" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not check the current sign-in session.");
        return response.json();
      })
      .then(({ user }) => {
        if (!active) return;
        setAuthUser(user || null);
        setIsSignedIn(Boolean(user));
        setSessionReady(true);
      })
      .catch((error) => {
        console.error("RideBD session check failed:", error);
        if (active) setSessionReady(true);
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    setResultsPage(1);
  }, [brand, conditionFilter, engineCapacity, location, maxMileage, maxPrice, minimumPrice, modelYear, query, sellerTypeFilter, sort]);

  useEffect(() => {
    const handlePopState = () => {
      const nextPage = getPageFromUrl();
      setPage(nextPage);
      setActiveNav(getActiveNavFromUrl());
      setSelectedBike(["detail", "inspection", "reservation", "checkout"].includes(nextPage) ? getBikeFromUrl() : null);
      if (nextPage !== "results") setShowMobileFilters(false);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const handleHashChange = () => setActiveNav(getActiveNavFromUrl());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigateToResults = () => {
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("page", "results");
    nextUrl.searchParams.delete("id");
    nextUrl.hash = "";
    window.history.pushState({ page: "results" }, "", nextUrl);
    setPage("results");
    setActiveNav("buy");
    setSelectedBike(null);
    setMobileMenuOpen(false);
    setShowMobileFilters(false);
    setResultsStatus("loading");
    window.setTimeout(() => setResultsStatus("ready"), 250);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToHow = (event) => {
    if (event) event.preventDefault();
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("page", "how");
    nextUrl.searchParams.delete("id");
    nextUrl.searchParams.delete("returnTo");
    nextUrl.searchParams.delete("returnScroll");
    nextUrl.hash = "";
    window.history.pushState({ page: "how" }, "", nextUrl);
    setPage("how");
    setActiveNav("how");
    setSelectedBike(null);
    setMobileMenuOpen(false);
    setShowMobileFilters(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToBike = (bike) => {
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("page", "detail");
    nextUrl.searchParams.set("id", String(bike.id));
    nextUrl.hash = "";
    window.history.pushState({ page: "detail", bikeId: bike.id }, "", nextUrl);
    setSelectedBike(bike);
    setPage("detail");
    setActiveNav("buy");
    setMobileMenuOpen(false);
    setShowMobileFilters(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateHome = (event) => {
    if (event) event.preventDefault();
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.delete("page");
    nextUrl.searchParams.delete("id");
    nextUrl.searchParams.delete("returnTo");
    nextUrl.searchParams.delete("returnScroll");
    nextUrl.hash = "";
    window.history.pushState({ page: "home" }, "", nextUrl);
    setPage("home");
    setActiveNav("");
    setSelectedBike(null);
    setMobileMenuOpen(false);
    setShowMobileFilters(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToHomeSection = (event, sectionId, navKey = "") => {
    if (page === "home") {
      if (navKey) setActiveNav(navKey);
      return;
    }
    event.preventDefault();
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.delete("page");
    nextUrl.searchParams.delete("id");
    nextUrl.searchParams.delete("returnTo");
    nextUrl.searchParams.delete("returnScroll");
    nextUrl.hash = sectionId;
    window.history.pushState({ page: "home", sectionId }, "", nextUrl);
    setPage("home");
    setActiveNav(navKey);
    setSelectedBike(null);
    setMobileMenuOpen(false);
    setShowMobileFilters(false);
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  };

  const signOut = async () => {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin",
      });
      if (!response.ok) throw new Error("The server could not end this session.");
      setAuthUser(null);
      setIsSignedIn(false);
      notify("You’re signed out.");
    } catch (error) {
      console.error("RideBD sign-out failed:", error);
      notify("Could not sign out right now. Please try again.");
    }
  };

  const navigateToAuth = (event, options = {}) => {
    if (event && typeof event.preventDefault === "function") event.preventDefault();
    const currentUrl = new URL(window.location.href);
    const returnTo = options.returnTo || `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`;
    const nextUrl = new URL(currentUrl);
    nextUrl.searchParams.set("page", "auth");
    nextUrl.searchParams.set("returnTo", returnTo);
    nextUrl.searchParams.set(
      "returnScroll",
      String(Number.isFinite(options.returnScroll) ? options.returnScroll : Math.round(window.scrollY)),
    );
    if (options.action) nextUrl.searchParams.set("returnAction", options.action);
    else nextUrl.searchParams.delete("returnAction");
    nextUrl.searchParams.delete("id");
    nextUrl.hash = "";
    if (options.replaceCurrent) window.history.replaceState({ page: "auth" }, "", nextUrl);
    else window.history.pushState({ page: "auth" }, "", nextUrl);
    setPage("auth");
    setSelectedBike(null);
    setMobileMenuOpen(false);
    setShowMobileFilters(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (!sessionReady || isSignedIn || page === "auth" || !requiresAuthentication) return;
    if (pendingSellRedirect) return;
    navigateToAuth(null, { replaceCurrent: true });
  }, [isSignedIn, navigateToAuth, page, pendingSellRedirect, requiresAuthentication, sessionReady]);

  useEffect(() => {
    if (!sessionReady || !pendingSellRedirect) return;
    const pendingRedirect = pendingSellRedirect;
    setPendingSellRedirect(null);
    if (isSignedIn) {
      setShowPostModal(true);
      return;
    }
    navigateToAuth(null, { action: "sell", ...pendingRedirect });
  }, [isSignedIn, navigateToAuth, pendingSellRedirect, sessionReady]);

  const openSellModal = () => {
    setMobileMenuOpen(false);
    setShowMobileFilters(false);
    if (!sessionReady) {
      const currentUrl = new URL(window.location.href);
      setPendingSellRedirect({
        returnTo: `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`,
        returnScroll: Math.round(window.scrollY),
      });
      return;
    }
    if (!isSignedIn) {
      navigateToAuth(null, { action: "sell" });
      return;
    }
    setShowPostModal(true);
  };

  const closeSellModal = () => setShowPostModal(false);

  const navigateToTransactionPage = (transactionPage, bike = selectedBike) => {
    if (!bike) return;
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("page", transactionPage);
    nextUrl.searchParams.set("id", String(bike.id));
    nextUrl.searchParams.delete("returnTo");
    nextUrl.searchParams.delete("returnScroll");
    nextUrl.hash = "";
    window.history.pushState({ page: transactionPage, bikeId: bike.id }, "", nextUrl);
    setPage(transactionPage);
    setSelectedBike(bike);
    setActiveNav("buy");
    setMobileMenuOpen(false);
    setShowMobileFilters(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateBackToBike = () => {
    if (selectedBike) navigateToBike(selectedBike);
    else navigateToResults();
  };

  const navigateToInspection = (event, bikeToInspect = null) => {
    if (event) event.preventDefault();
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("page", "inspection");
    if (bikeToInspect) nextUrl.searchParams.set("id", String(bikeToInspect.id));
    else nextUrl.searchParams.delete("id");
    nextUrl.hash = "";
    window.history.pushState({ page: "inspection" }, "", nextUrl);
    setPage("inspection");
    setActiveNav("inspection");
    setSelectedBike(bikeToInspect);
    setMobileMenuOpen(false);
    setShowMobileFilters(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filteredBikes = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const result = bikes.filter((bike) => {
      const matchesQuery =
        !normalizedQuery ||
        `${bike.title} ${bike.brand} ${bike.location}`.toLowerCase().includes(normalizedQuery);
      const matchesBrand = brand === "All bikes" || bike.brand === brand;
      const matchesPrice = maxPrice === "Any price" || bike.price <= Number(maxPrice);
      const matchesLocation =
        location === "Anywhere in Bangladesh" ||
        bike.location.toLowerCase().includes(location.toLowerCase());
      const matchesMinPrice = !minimumPrice || bike.price >= Number(minimumPrice);
      const matchesYear = modelYear === "Any year" || bike.year >= Number(modelYear);
      const matchesEngine =
        engineCapacity === "Any cc" ||
        (engineCapacity === "Up to 125 cc" && bike.cc <= 125) ||
        (engineCapacity === "126–160 cc" && bike.cc >= 126 && bike.cc <= 160) ||
        (engineCapacity === "161–250 cc" && bike.cc >= 161 && bike.cc <= 250) ||
        (engineCapacity === "Over 250 cc" && bike.cc > 250);
      const mileage = Number(bike.mileage.replace(/[^\d]/g, ""));
      const matchesMileage = maxMileage === "Any mileage" || mileage <= Number(maxMileage);
      const matchesCondition = conditionFilter === "Any condition" || bike.condition === conditionFilter;
      const matchesSellerType = sellerTypeFilter === "All sellers" || bike.sellerType === sellerTypeFilter;
      return (
        matchesQuery &&
        matchesBrand &&
        matchesPrice &&
        matchesLocation &&
        matchesMinPrice &&
        matchesYear &&
        matchesEngine &&
        matchesMileage &&
        matchesCondition &&
        matchesSellerType
      );
    });

    if (sort === "Price: low to high") result.sort((a, b) => a.price - b.price);
    if (sort === "Price: high to low") result.sort((a, b) => b.price - a.price);
    if (sort === "Year: newest first") result.sort((a, b) => b.year - a.year);
    return result;
  }, [
    brand,
    conditionFilter,
    engineCapacity,
    location,
    maxMileage,
    maxPrice,
    minimumPrice,
    modelYear,
    query,
    sellerTypeFilter,
    sort,
  ]);

  const resultPageCount = Math.ceil(filteredBikes.length / RESULTS_PAGE_SIZE);
  const visibleBikes = filteredBikes.slice(
    (resultsPage - 1) * RESULTS_PAGE_SIZE,
    resultsPage * RESULTS_PAGE_SIZE,
  );

  const toggleFavorite = (id) => {
    const updated = favorites.includes(id)
      ? favorites.filter((favorite) => favorite !== id)
      : [...favorites, id];
    try {
      window.localStorage.setItem("ridebd_favorites", JSON.stringify(updated));
      setFavorites(updated);
      notify(updated.includes(id) ? "Bike saved to your favorites." : "Bike removed from your favorites.");
    } catch {
      notify("This bike could not be saved in this browser. Check browser storage and try again.");
    }
  };

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  const resetFilters = () => {
    setBrand("All bikes");
    setMinimumPrice("");
    setMaxPrice("Any price");
    setModelYear("Any year");
    setEngineCapacity("Any cc");
    setMaxMileage("Any mileage");
    setConditionFilter("Any condition");
    setSellerTypeFilter("All sellers");
    setLocation("Anywhere in Bangladesh");
    setQuery("");
  };

  const toggleCompare = (id) => {
    if (compareIds.includes(id)) {
      setCompareIds((current) => current.filter((compareId) => compareId !== id));
      return;
    }
    if (compareIds.length >= 3) {
      notify(isBangla ? "একসঙ্গে সর্বোচ্চ ৩টি বাইক তুলনা করতে পারবেন।" : "You can compare up to 3 bikes at a time.");
      return;
    }
    setCompareIds((current) => [...current, id]);
  };

  const retryResults = () => {
    setResultsStatus("loading");
    window.setTimeout(() => setResultsStatus("ready"), 250);
  };

  const activeFilters = [];
  if (query.trim()) activeFilters.push({ id: "model", label: `Model: ${query.trim()}`, clear: () => setQuery("") });
  if (brand !== "All bikes") activeFilters.push({ id: "make", label: `Make: ${brand}`, clear: () => setBrand("All bikes") });
  if (minimumPrice || maxPrice !== "Any price") {
    activeFilters.push({
      id: "price",
      label: `Price: ${minimumPrice ? formatPrice(Number(minimumPrice)) : "৳0"} – ${maxPrice === "Any price" ? "Any" : formatPrice(Number(maxPrice))}`,
      clear: () => { setMinimumPrice(""); setMaxPrice("Any price"); },
    });
  }
  if (modelYear !== "Any year") activeFilters.push({ id: "year", label: `Year: ${modelYear}+`, clear: () => setModelYear("Any year") });
  if (engineCapacity !== "Any cc") activeFilters.push({ id: "engine", label: engineCapacity, clear: () => setEngineCapacity("Any cc") });
  if (maxMileage !== "Any mileage") activeFilters.push({ id: "mileage", label: `Mileage: ≤${Number(maxMileage) / 1000}k km`, clear: () => setMaxMileage("Any mileage") });
  if (conditionFilter !== "Any condition") activeFilters.push({ id: "condition", label: `Condition: ${conditionFilter}`, clear: () => setConditionFilter("Any condition") });
  if (location !== "Anywhere in Bangladesh") activeFilters.push({ id: "location", label: `District: ${location}`, clear: () => setLocation("Anywhere in Bangladesh") });
  if (sellerTypeFilter !== "All sellers") activeFilters.push({ id: "seller", label: sellerTypeFilter, clear: () => setSellerTypeFilter("All sellers") });

  const districtOptions = Array.from(new Set(bikes.map((bike) => bike.location.split(",").pop().trim())));
  const comparedBikes = bikes.filter((bike) => compareIds.includes(bike.id));
  const relatedBikes = selectedBike
    ? bikes
      .filter((bike) => bike.id !== selectedBike.id)
      .sort((first, second) => Number(second.brand === selectedBike.brand) - Number(first.brand === selectedBike.brand))
      .slice(0, 3)
    : [];

  const filtersContent = (
    <div className="space-y-6">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold text-brand-ink">{isBangla ? "ব্র্যান্ড" : "Make"}</h3>
          {brand !== "All bikes" && (
            <button onClick={() => setBrand("All bikes")} className="text-xs font-semibold text-brand">{isBangla ? "মুছুন" : "Clear"}</button>
          )}
        </div>
        <div className="space-y-2.5">
          {brands.slice(1).map((item) => (
            <label key={item} className="flex cursor-pointer items-center gap-2.5 text-sm text-brand-muted">
              <input
                type="radio"
                name="brand"
                className="radio radio-primary radio-sm"
                checked={brand === item}
                onChange={() => setBrand(item)}
              />
              {item}
              <span className="ml-auto text-xs text-[#99A39F]">
                {bikes.filter((bike) => bike.brand === item).length}
              </span>
            </label>
          ))}
        </div>
      </div>
      <div className="border-t border-brand-line pt-5">
        <label htmlFor="price-filter" className="mb-3 block text-sm font-bold text-brand-ink">{isBangla ? "সর্বোচ্চ বাজেট" : "Maximum budget"}</label>
        <select
          id="price-filter"
          className="select select-bordered h-11 min-h-0 w-full border-brand-line bg-white text-sm focus:border-brand"
          value={maxPrice}
          onChange={(event) => setMaxPrice(event.target.value)}
        >
          <option value="Any price">{isBangla ? "যেকোনো বাজেট" : "Any price"}</option>
          <option value="200000">{isBangla ? "৳২ লাখ পর্যন্ত" : "Up to ৳2 lakh"}</option>
          <option value="250000">{isBangla ? "৳২.৫ লাখ পর্যন্ত" : "Up to ৳2.5 lakh"}</option>
          <option value="300000">{isBangla ? "৳৩ লাখ পর্যন্ত" : "Up to ৳3 lakh"}</option>
        </select>
      </div>
      <div className="border-t border-brand-line pt-5">
        <label htmlFor="area-filter" className="mb-3 block text-sm font-bold text-brand-ink">{isBangla ? "অবস্থান" : "Location"}</label>
        <select
          id="area-filter"
          className="select select-bordered h-11 min-h-0 w-full border-brand-line bg-white text-sm focus:border-brand"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
        >
          <option value="Anywhere in Bangladesh">{isBangla ? "সারা বাংলাদেশ" : "Anywhere in Bangladesh"}</option>
          <option>Dhaka</option>
          <option>Chattogram</option>
          <option>Sylhet</option>
          <option>Rajshahi</option>
        </select>
      </div>
      <button onClick={resetFilters} className="text-sm font-semibold text-brand hover:text-brand-dark">
        {isBangla ? "সব ফিল্টার মুছুন" : "Reset all filters"}
      </button>
    </div>
  );

  const searchFiltersContent = (
    <div className="space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold">{isBangla ? "ব্র্যান্ড" : "Make"}</span>
        <select value={brand} onChange={(event) => setBrand(event.target.value)} className="select select-bordered h-10 min-h-0 w-full border-brand-line bg-white text-sm">
          <option value="All bikes">{isBangla ? "সব ব্র্যান্ড" : "All makes"}</option>
          {brands.slice(1).map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold">{isBangla ? "মডেল বা ব্র্যান্ড খুঁজুন" : "Model"}</span>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={isBangla ? "যেমন, FZ-S" : "e.g. FZ-S"} className="input input-bordered h-10 w-full border-brand-line bg-white text-sm" />
      </label>
      <div>
        <span className="mb-1.5 block text-xs font-semibold">{isBangla ? "দামের সীমা (BDT)" : "Price range (BDT)"}</span>
        <div className="grid grid-cols-2 gap-2">
          <label>
            <span className="sr-only">Minimum price in BDT</span>
            <input type="number" min="0" value={minimumPrice} onChange={(event) => setMinimumPrice(event.target.value)} placeholder="Min ৳" className="input input-bordered h-10 w-full border-brand-line bg-white text-sm" />
          </label>
          <label>
            <span className="sr-only">Maximum price in BDT</span>
            <select value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} className="select select-bordered h-10 min-h-0 w-full border-brand-line bg-white text-sm">
              <option value="Any price">Max ৳</option>
              <option value="150000">৳1.5 lakh</option>
              <option value="200000">৳2 lakh</option>
              <option value="250000">৳2.5 lakh</option>
              <option value="300000">৳3 lakh</option>
              <option value="400000">৳4 lakh</option>
              <option value="500000">৳5 lakh</option>
            </select>
          </label>
        </div>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold">{isBangla ? "মডেল ইয়ার" : "Model year"}</span>
        <select value={modelYear} onChange={(event) => setModelYear(event.target.value)} className="select select-bordered h-10 min-h-0 w-full border-brand-line bg-white text-sm">
          <option value="Any year">{isBangla ? "যেকোনো বছর" : "Any year"}</option>
          {[2024, 2023, 2022, 2021, 2020, 2019].map((year) => <option key={year} value={year}>{year}+</option>)}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold">{isBangla ? "ইঞ্জিন ক্ষমতা" : "Engine capacity (cc)"}</span>
        <select value={engineCapacity} onChange={(event) => setEngineCapacity(event.target.value)} className="select select-bordered h-10 min-h-0 w-full border-brand-line bg-white text-sm">
          <option value="Any cc">{isBangla ? "যেকোনো ক্ষমতা" : "Any capacity"}</option>
          <option value="Up to 125 cc">Up to 125 cc</option>
          <option value="126–160 cc">126–160 cc</option>
          <option value="161–250 cc">161–250 cc</option>
          <option value="Over 250 cc">Over 250 cc</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold">{isBangla ? "সর্বোচ্চ মাইলেজ" : "Maximum mileage"}</span>
        <select value={maxMileage} onChange={(event) => setMaxMileage(event.target.value)} className="select select-bordered h-10 min-h-0 w-full border-brand-line bg-white text-sm">
          <option value="Any mileage">{isBangla ? "যেকোনো মাইলেজ" : "Any mileage"}</option>
          <option value="10000">Up to 10,000 km</option>
          <option value="20000">Up to 20,000 km</option>
          <option value="30000">Up to 30,000 km</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold">{isBangla ? "অবস্থা" : "Condition"}</span>
        <select value={conditionFilter} onChange={(event) => setConditionFilter(event.target.value)} className="select select-bordered h-10 min-h-0 w-full border-brand-line bg-white text-sm">
          <option value="Any condition">{isBangla ? "যেকোনো অবস্থা" : "Any condition"}</option>
          {["Excellent", "Very good", "Good"].map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold">{isBangla ? "জেলা" : "Location / district"}</span>
        <select value={location} onChange={(event) => setLocation(event.target.value)} className="select select-bordered h-10 min-h-0 w-full border-brand-line bg-white text-sm">
          <option value="Anywhere in Bangladesh">{isBangla ? "সারা বাংলাদেশ" : "All Bangladesh"}</option>
          {districtOptions.map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold">{isBangla ? "বিক্রেতার ধরন" : "Listing type"}</span>
        <select value={sellerTypeFilter} onChange={(event) => setSellerTypeFilter(event.target.value)} className="select select-bordered h-10 min-h-0 w-full border-brand-line bg-white text-sm">
          <option value="All sellers">{isBangla ? "সব বিক্রেতা" : "All sellers"}</option>
          <option value="Private seller">{isBangla ? "ব্যক্তিগত বিক্রেতা" : "Private seller"}</option>
          <option value="Dealer">{isBangla ? "ডিলার" : "Dealer"}</option>
        </select>
      </label>
      <button onClick={resetFilters} className="pt-1 text-sm font-semibold text-brand hover:text-brand-dark">{isBangla ? "সব ফিল্টার মুছুন" : "Reset all filters"}</button>
    </div>
  );

  if (page === "auth") {
    return (
      <AuthPage
        onBrowse={navigateHome}
        onSignedIn={(user) => {
          setAuthUser(user);
          setIsSignedIn(true);
          setSessionReady(true);
          const authParams = new URLSearchParams(window.location.search);
          const returnTo = authParams.get("returnTo");
          setShowPostModal(authParams.get("returnAction") === "sell");
          if (returnTo?.startsWith("/") && !returnTo.startsWith("//")) {
            const returnUrl = new URL(returnTo, window.location.origin);
            if (returnUrl.origin === window.location.origin && returnUrl.searchParams.get("page") !== "auth") {
              const savedScroll = Number(new URLSearchParams(window.location.search).get("returnScroll"));
              window.history.replaceState({ page: returnUrl.searchParams.get("page") || "home" }, "", returnUrl);
              const nextPage = getPageFromUrl();
              setPage(nextPage);
              setActiveNav(getActiveNavFromUrl());
              setSelectedBike(["detail", "inspection", "reservation", "checkout"].includes(nextPage) ? getBikeFromUrl() : null);
              setMobileMenuOpen(false);
              setShowMobileFilters(false);
              window.setTimeout(() => window.scrollTo(0, Number.isFinite(savedScroll) ? Math.max(0, savedScroll) : 0), 0);
              return;
            }
          }
          navigateHome();
        }}
      />
    );
  }

  if (requiresAuthentication && !isSignedIn) {
    return (
      <main data-theme="ridebd" className="grid min-h-screen place-items-center bg-brand-canvas">
        <p role="status" aria-live="polite">
          {sessionReady ? "Redirecting to sign in…" : "Checking your sign-in status…"}
        </p>
      </main>
    );
  }

  return (
    <div lang={language} data-theme="ridebd" className="min-h-screen bg-brand-canvas text-brand-ink">
      <div className="border-b border-brand-line bg-white">
      <div className="relative mx-auto flex h-[74px] max-w-[1700px] items-center px-4 sm:px-6 lg:px-8">
        <div className="shrink-0">
          <Logo onClick={navigateHome} />
        </div>
        <div className="ml-auto flex min-w-0 items-center gap-1 md:gap-2 lg:gap-4">
          <nav className="hidden shrink-0 items-center gap-3 lg:gap-4 xl:absolute xl:left-1/2 xl:-translate-x-1/2 xl:gap-6 md:flex">
            <a
              href="?page=results"
              onClick={(event) => { event.preventDefault(); navigateToResults(); }}
              className={desktopNavClass("buy")}
              aria-current={activeNavKey === "buy" ? "page" : undefined}
            >
              {isBangla ? "বাইক কিনুন" : "Buy a bike"}
            </a>
            <button
              onClick={openSellModal}
              className={desktopNavClass("sell")}
              aria-pressed={activeNavKey === "sell"}
            >
              {isBangla ? "বাইক বিক্রি করুন" : "Sell your bike"}
            </button>
            <a
              href="?page=inspection"
              onClick={navigateToInspection}
              className={desktopNavClass("inspection")}
              aria-current={activeNavKey === "inspection" ? "location" : undefined}
            >
              {isBangla ? "ইন্সপেকশন" : "Inspection"}
            </a>
            <a
              href="?page=how"
              onClick={navigateToHow}
              className={desktopNavClass("how")}
              aria-current={activeNavKey === "how" ? "location" : undefined}
            >
              {isBangla ? "যেভাবে কাজ করে" : "How it works"}
            </a>
          </nav>
          <div className="flex shrink-0 items-center gap-1 md:gap-1.5 lg:gap-2">
            <button
              onClick={() => isSignedIn ? signOut() : navigateToAuth()}
              aria-label={isSignedIn ? `Sign out${authUser?.name ? ` ${authUser.name}` : ""}` : "Sign in to RideBD"}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg border border-brand-line bg-white px-2 lg:px-3 text-xs font-semibold text-brand hover:border-brand sm:text-sm"
            >
              <UserRound size={16} /> <span className="hidden lg:inline">{isSignedIn ? "Sign out" : "Sign in"}</span>
            </button>
            <button
              onClick={openSellModal}
              className="hidden items-center gap-2 whitespace-nowrap rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark lg:inline-flex"
            >
              <span>{isBangla ? "বাইক বিক্রি করুন" : "Sell your bike"}</span><Plus size={16} />
            </button>
            <label className="relative flex h-11 items-center">
              <span className="sr-only">{isBangla ? "ভাষা নির্বাচন করুন" : "Choose language"}</span>
              <select
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                className="h-11 appearance-none rounded-lg border border-brand-line bg-white py-2 pl-3 pr-7 text-xs font-semibold text-brand-ink"
                aria-label={isBangla ? "ভাষা নির্বাচন করুন" : "Choose language"}
              >
                <option value="en">EN</option>
                <option value="bn">বাংলা</option>
              </select>
              <ChevronDown size={13} className="pointer-events-none absolute right-2 text-brand-muted" />
            </label>
            <button
              onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-brand-line text-brand-ink md:hidden"
              aria-label={mobileMenuOpen
                ? (isBangla ? "মেনু বন্ধ করুন" : "Close menu")
                : (isBangla ? "মেনু খুলুন" : "Open menu")}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>
        {mobileMenuOpen && (
          <nav className="border-t border-brand-line bg-white px-4 py-3 md:hidden">
            <a href="?page=results" onClick={(event) => { event.preventDefault(); navigateToResults(); }} className={mobileNavClass("buy")} aria-current={activeNavKey === "buy" ? "page" : undefined}>{isBangla ? "বাইক কিনুন" : "Buy a bike"}</a>
            <button onClick={openSellModal} className={`${mobileNavClass("sell")} w-full text-left`} aria-pressed={activeNavKey === "sell"}>{isBangla ? "বাইক বিক্রি করুন" : "Sell your bike"}</button>
            <a href="?page=inspection" onClick={navigateToInspection} className={mobileNavClass("inspection")} aria-current={activeNavKey === "inspection" ? "location" : undefined}>{isBangla ? "ইন্সপেকশন" : "Inspection"}</a>
            <a href="?page=how" onClick={navigateToHow} className={mobileNavClass("how")} aria-current={activeNavKey === "how" ? "page" : undefined}>{isBangla ? "যেভাবে কাজ করে" : "How it works"}</a>
          </nav>
        )}
      </div>

      <main>
        {page === "reservation" && selectedBike ? (
          <ReservationPage
            bike={selectedBike}
            signedIn={isSignedIn}
            user={authUser}
            onBack={navigateBackToBike}
            onSignIn={navigateToAuth}
            onInspection={() => navigateToInspection(null, selectedBike)}
          />
        ) : page === "checkout" && selectedBike ? (
          <CheckoutPage
            bike={selectedBike}
            signedIn={isSignedIn}
            user={authUser}
            onBack={navigateBackToBike}
            onSignIn={navigateToAuth}
            onInspection={() => navigateToInspection(null, selectedBike)}
          />
        ) : page === "inspection" ? (
          <InspectionPage
            isBangla={isBangla}
            onNavigateHome={navigateHome}
            selectedBike={selectedBike}
          />
        ) : page === "how" ? (
          <HowItWorksPage
            isBangla={isBangla}
            onNavigateHome={navigateHome}
            onBrowse={navigateToResults}
            onSell={openSellModal}
            onInspection={() => navigateToInspection()}
          />
        ) : page === "detail" && selectedBike ? (
          <BikeDetailPage
            bike={selectedBike}
            relatedBikes={relatedBikes}
            isBangla={isBangla}
            favorites={favorites}
            onFavorite={toggleFavorite}
            onOpenBike={navigateToBike}
            onNavigateBack={navigateToResults}
            onContact={(method) => setBuyerAction({ type: "contact", bike: selectedBike, method })}
            onBookInspection={() => navigateToInspection(null, selectedBike)}
            onReserve={() => navigateToTransactionPage("reservation", selectedBike)}
            onCheckout={() => navigateToTransactionPage("checkout", selectedBike)}
            onReport={() => setBuyerAction({ type: "report", bike: selectedBike })}
          />
        ) : page === "results" ? (
          <SearchResultsPage
            isBangla={isBangla}
            query={query}
            location={location}
            brand={brand}
            sort={sort}
            setSort={setSort}
            filteredBikes={filteredBikes}
            visibleBikes={visibleBikes}
            currentPage={resultsPage}
            pageCount={resultPageCount}
            onPageChange={setResultsPage}
            activeFilters={activeFilters}
            onClearFilters={resetFilters}
            onNavigateHome={navigateHome}
            onOpenFilters={() => setShowMobileFilters(true)}
            filtersContent={searchFiltersContent}
            favorites={favorites}
            onFavorite={toggleFavorite}
            onOpenBike={navigateToBike}
            onCompare={toggleCompare}
            compareIds={compareIds}
            comparedBikes={comparedBikes}
            onOpenCompare={() => setShowCompareModal(true)}
            onClearCompare={() => setCompareIds([])}
            onSaveSearch={() => setBuyerAction({ type: "save-search" })}
            status={resultsStatus}
            onRetry={retryResults}
          />
        ) : (
          <>
        <section className="hero-shell relative overflow-hidden bg-brand-canvas">
          <div aria-hidden="true" className="hero-art">
            {heroImages.map((image, index) => (
              <img
                key={image}
                src={image}
                alt=""
                className={index === heroImageIndex ? "is-active" : ""}
              />
            ))}
          </div>
          <div className="relative mx-auto flex min-h-0 max-w-[1700px] items-center px-4 py-8 sm:px-6 sm:py-12 lg:min-h-[calc(100vh-74px)] lg:px-8 lg:py-12">
            <div className="relative z-10 w-full max-w-[740px]">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-line bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.11em] text-brand sm:mb-6">
                <span className="h-2 w-2 rounded-full bg-brand-amber" />
                {isBangla ? "বাংলাদেশের জন্য তৈরি" : "Built for Bangladesh"}
              </span>
              <h1 className="max-w-[650px] text-[40px] font-extrabold leading-[1.06] tracking-[-0.055em] text-brand-ink sm:text-[60px] sm:leading-[1.04] sm:tracking-[-0.06em] lg:text-[72px]">
                <span className="block">{isBangla ? "সঠিক বাইক খুঁজুন।" : "Find the right bike."}</span>
                <span className="block text-brand">{isBangla ? "আত্মবিশ্বাসে চালান।" : "Ride with confidence."}</span>
              </h1>
              <p className="mt-4 max-w-[610px] text-sm leading-6 text-brand-muted sm:mt-5 sm:text-lg sm:leading-8">
                {isBangla
                  ? "কাল্পনিক নমুনা বিজ্ঞাপন তুলনা করুন, সরাসরি বিক্রেতার সঙ্গে কথা বলুন এবং চাইলে স্বাধীন ইন্সপেকশন নিন।"
                  : "Explore motorcycle listings, review buying guidance, and learn about optional independent inspections."}
              </p>
              <button
                onClick={openSellModal}
                className="mt-5 inline-flex h-12 items-center gap-2 rounded-xl border border-brand-line bg-white px-5 text-sm font-bold text-brand-ink shadow-sm transition hover:border-brand hover:text-brand sm:mt-6 sm:h-[54px]"
              >
                <Plus size={19} /> {isBangla ? "বাইক বিক্রি করুন" : "Sell your bike"}
              </button>
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  navigateToResults();
                }}
                className="mt-6 grid max-w-[730px] grid-cols-1 gap-2.5 rounded-2xl border border-white bg-white p-3 shadow-soft sm:mt-8 sm:grid-cols-2 sm:gap-3 sm:p-5"
              >
                <label className="flex h-12 items-center gap-3 rounded-xl border border-brand-line bg-brand-canvas px-4 sm:h-[54px]">
                  <Search size={18} className="shrink-0 text-brand-muted" />
                  <span className="sr-only">{isBangla ? "বাইক খুঁজুন" : "Search bikes"}</span>
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={isBangla ? "ব্র্যান্ড বা মডেল খুঁজুন" : "Search by brand or model"}
                    className="w-full bg-transparent text-sm text-brand-ink outline-none placeholder:text-brand-muted"
                  />
                </label>
                <label className="flex h-12 items-center gap-3 rounded-xl border border-brand-line bg-brand-canvas px-4 sm:h-[54px]">
                  <span className="text-sm font-semibold text-brand-muted">৳</span>
                  <span className="sr-only">{isBangla ? "সর্বোচ্চ বাজেট নির্বাচন করুন" : "Choose maximum budget"}</span>
                  <select
                    value={maxPrice}
                    onChange={(event) => setMaxPrice(event.target.value)}
                    className="w-full appearance-none bg-transparent text-sm text-brand-ink outline-none"
                  >
                    <option value="Any price">{isBangla ? "যেকোনো বাজেট" : "Any budget"}</option>
                    <option value="200000">{isBangla ? "৳২ লাখের মধ্যে" : "Under ৳2 lakh"}</option>
                    <option value="250000">{isBangla ? "৳২.৫ লাখের মধ্যে" : "Under ৳2.5 lakh"}</option>
                    <option value="300000">{isBangla ? "৳৩ লাখের মধ্যে" : "Under ৳3 lakh"}</option>
                  </select>
                  <ChevronDown size={16} className="shrink-0 text-brand-muted" />
                </label>
                <label className="flex h-12 items-center gap-3 rounded-xl border border-brand-line bg-brand-canvas px-4 sm:h-[54px]">
                  <MapPin size={18} className="shrink-0 text-brand-muted" />
                  <span className="sr-only">{isBangla ? "অবস্থান নির্বাচন করুন" : "Choose location"}</span>
                  <select
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    className="w-full appearance-none bg-transparent text-sm text-brand-ink outline-none"
                  >
                    <option value="Anywhere in Bangladesh">{isBangla ? "সারা বাংলাদেশ" : "All Bangladesh"}</option>
                    <option>Dhaka</option>
                    <option>Chattogram</option>
                    <option>Sylhet</option>
                    <option>Rajshahi</option>
                  </select>
                  <ChevronDown size={16} className="shrink-0 text-brand-muted" />
                </label>
                <button type="submit" className="flex h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-sm font-bold text-white transition hover:bg-brand-dark sm:h-[54px]">
                  {isBangla ? "বাইক খুঁজুন" : "Search bikes"}
                </button>
                <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
                  <span className="mr-1 text-xs font-medium text-brand-muted">{isBangla ? "জনপ্রিয়:" : "Popular:"}</span>
                  {[
                    { label: "Yamaha FZ", onClick: () => { setBrand("Yamaha"); setQuery(""); } },
                    { label: "Honda CB", onClick: () => { setBrand("Honda"); setQuery(""); } },
                    { label: isBangla ? "৳২ লাখের মধ্যে" : "Under ৳2 lakh", onClick: () => setMaxPrice("200000") },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={item.onClick}
                      className="rounded-full bg-brand-canvas px-3 py-1.5 text-xs font-medium text-brand-muted transition hover:bg-brand-line hover:text-brand"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </form>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1700px] px-4 pb-14 pt-12 sm:px-6 lg:px-8" id="browse">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-brand">{isBangla ? "আপনার পরবর্তী যাত্রার জন্য" : "Made for your next chapter"}</p>
              <h2 className="text-[28px] font-extrabold tracking-[-0.045em] sm:text-[34px]">{isBangla ? "বাইক দেখুন" : "Browse bikes"}</h2>
              <p className="mt-2 text-sm text-brand-muted">{isBangla ? "বিজ্ঞাপনের তথ্য প্রদর্শনমূলক; এগুলো বাস্তব বিক্রির অফার নয়।" : "Listing details shown here are illustrative, not live offers."}</p>
            </div>
            <button
              onClick={navigateToResults}
              className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-lg bg-brand px-4 text-sm font-semibold text-white transition hover:bg-brand-dark sm:self-auto"
            >
              {isBangla ? "সব বাইক দেখুন" : "Buy a bike"} <ArrowRight size={15} />
            </button>
          </div>

          <div className="mb-4 flex justify-end">
            <label className="flex min-h-11 w-full items-center gap-3 rounded-lg border border-brand-line bg-white px-3 text-sm text-brand-muted sm:w-auto">
              <span className="font-semibold text-brand-ink">{isBangla ? "কোম্পানি" : "Company"}</span>
              <select
                value={browseBrand}
                onChange={(event) => setBrowseBrand(event.target.value)}
                className="min-h-10 flex-1 bg-transparent font-semibold text-brand-ink outline-none sm:min-w-36"
                aria-label={isBangla ? "কোম্পানি অনুযায়ী বাইক ফিল্টার করুন" : "Filter bikes by company"}
              >
                <option value="All companies">{isBangla ? "সব কোম্পানি" : "All companies"}</option>
                {brands.slice(1).map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bikes
              .filter((bike) => browseBrand === "All companies" || bike.brand === browseBrand)
              .slice(0, 4)
              .map((bike) => (
                <ListingCard
                  key={bike.id}
                  bike={bike}
                  isFavorite={favorites.includes(bike.id)}
                  onFavorite={toggleFavorite}
                  onOpen={navigateToBike}
                  language={language}
                />
              ))}
          </div>
        </section>

        <section id="how-it-works" className="border-y border-brand-line bg-white">
          <div className="mx-auto max-w-[1700px] px-4 py-12 sm:px-6 lg:px-8">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">{isBangla ? "যেভাবে কাজ করে" : "How it works"}</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.045em]">{isBangla ? "আপনার পরবর্তী বাইক খোঁজা সহজ" : "A clearer way to find your next bike"}</h2>
              <p className="mt-2 text-sm leading-6 text-brand-muted">{isBangla ? "নিজের গতিতে খুঁজুন, কথা বলুন এবং সিদ্ধান্ত নিন।" : "Search at your own pace, talk directly, and make an informed decision."}</p>
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {[
                {
                  icon: <Search size={19} />,
                  title: isBangla ? "বাইক খুঁজুন" : "Find a bike",
                  copy: isBangla ? "ব্র্যান্ড, বাজেট ও অবস্থান অনুযায়ী বিজ্ঞাপনের তথ্য তুলনা করুন।" : "Compare listing details by make, budget, and location.",
                },
                {
                  icon: <MessageCircle size={19} />,
                  title: isBangla ? "বিক্রেতার সঙ্গে কথা বলুন" : "Talk to the seller",
                  copy: isBangla ? "প্রশ্ন করুন এবং সরাসরি দেখা করার ব্যবস্থা করুন।" : "Ask questions and arrange a viewing directly.",
                },
                {
                  icon: <ClipboardCheck size={19} />,
                  title: isBangla ? "ইন্সপেকশন ও কাগজপত্র" : "Inspect and complete paperwork",
                  copy: isBangla ? "চাইলে স্বাধীন ইন্সপেকশন নিন এবং মালিকানা বদলের কাগজপত্র যাচাই করুন।" : "Choose an independent inspection if you wish, then review ownership-transfer paperwork.",
                },
              ].map((item, index) => (
                <div key={item.title} className="rounded-2xl border border-brand-line bg-brand-canvas p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand shadow-sm">{item.icon}</div>
                  <p className="mt-4 text-sm font-bold">{String(index + 1).padStart(2, "0")} · {item.title}</p>
                  <p className="mt-1.5 text-sm leading-6 text-brand-muted">{item.copy}</p>
                </div>
              ))}
            </div>
            <a href="?page=how" onClick={navigateToHow} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand hover:text-brand-dark">
              {isBangla ? "সম্পূর্ণ নির্দেশিকা পড়ুন" : "Read the full guide"} <ArrowRight size={15} />
            </a>
          </div>
        </section>

        <TestimonialsSection isBangla={isBangla} />

        <section id="inspection" className="mx-auto max-w-[1700px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-6 rounded-2xl border border-brand-line bg-white p-6 shadow-soft sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-canvas text-brand"><ClipboardCheck size={23} /></span>
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand">{isBangla ? "ঐচ্ছিক, স্বাধীন সেবা" : "Optional, independent service"}</span>
              <h2 className="mt-1 text-xl font-extrabold tracking-[-0.03em]">{isBangla ? "চাইলে স্বাধীন ইন্সপেকশন নিন" : "Choose an independent inspection if you want one"}</h2>
              <p className="mt-2 text-sm leading-6 text-brand-muted">
                {isBangla
                  ? "ইন্সপেকশন ঐচ্ছিক এবং স্বাধীনভাবে ব্যবস্থা করা হয়। RideBD নমুনা বাইক বা বিক্রেতা যাচাই করেছে—এমন দাবি করে না।"
                  : "Inspection is optional and arranged independently. RideBD has not inspected or verified the listed bikes or sellers."}
              </p>
            </div>
            <a href="#safety" className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-brand-line px-4 text-sm font-semibold text-brand transition hover:border-brand">
              {isBangla ? "কেনার আগে কী দেখবেন" : "What to check before buying"} <ArrowRight size={15} />
            </a>
          </div>
        </section>

        <section id="safety" className="border-y border-brand-line bg-white">
          <div className="mx-auto max-w-[1700px] px-4 py-12 sm:px-6 lg:px-8">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-canvas px-3 py-1.5 text-xs font-semibold text-brand">
                <ShieldCheck size={14} /> {isBangla ? "নিরাপদে কেনাকাটার পরামর্শ" : "Buyer safety"}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.045em]">{isBangla ? "সময় নিন, নিজে যাচাই করুন" : "Take your time. Check for yourself."}</h2>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                isBangla
                  ? ["নিরাপদ জায়গায় দেখা করুন", "সম্ভব হলে দিনের আলোয় পরিচিত বা জনসমাগমপূর্ণ স্থানে দেখা করুন।"]
                  : ["Meet somewhere safe", "Choose a familiar public place and meet in daylight when possible."],
                isBangla
                  ? ["বাইক দেখে সিদ্ধান্ত নিন", "নিজে পরীক্ষা করুন অথবা চাইলে বিশ্বস্ত মেকানিক/স্বাধীন ইন্সপেক্টরের সাহায্য নিন।"]
                  : ["See the bike before deciding", "Inspect it yourself or bring a trusted mechanic or independent inspector."],
                isBangla
                  ? ["কাগজপত্র মিলিয়ে নিন", "মালিকানা ও রেজিস্ট্রেশন-সংক্রান্ত কাগজপত্র দেখে স্থানীয় ট্রান্সফার প্রক্রিয়া জানুন।"]
                  : ["Review the paperwork", "Check ownership and registration documents, then confirm local transfer steps."],
              ].map(([title, copy]) => (
                <article key={title} className="rounded-2xl border border-brand-line bg-brand-canvas p-5">
                  <h3 className="text-sm font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-brand-muted">{copy}</p>
                </article>
              ))}
            </div>
            <p className="mt-5 text-xs leading-5 text-brand-muted">
              {isBangla
                ? "RideBD ক্রেতা ও বিক্রেতাকে যুক্ত করে; পেমেন্ট বা এসক্রো পরিচালনা করে না।"
                : "RideBD connects buyers and sellers; it does not process payments or provide escrow."}
            </p>
          </div>
        </section>

        <section id="buyer-checklist" className="mx-auto max-w-[1700px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-brand-line/60 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-brand"><Bike size={23} /></span>
              <div>
                <h2 className="text-lg font-bold tracking-[-0.02em]">{isBangla ? "বাইক বিক্রি করতে চান?" : "Thinking of selling?"}</h2>
                <p className="mt-1 max-w-[530px] text-sm leading-6 text-brand-muted">{isBangla ? "বাইকের দরকারি তথ্য দিয়ে বিনামূল্যে বিজ্ঞাপন তৈরি করুন।" : "Create a clear listing with the details buyers care about. It’s free to get started."}</p>
              </div>
            </div>
            <button onClick={openSellModal} className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand-dark">
              {isBangla ? "বাইক বিজ্ঞাপন দিন" : "Post your bike"} <ArrowRight size={15} />
            </button>
          </div>
        </section>
          </>
        )}
      </main>

      <footer className="bg-brand-dark text-white">
        <div className="mx-auto max-w-[1700px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 border-b border-white/15 py-7 sm:py-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <a href="/" onClick={navigateHome} className="inline-flex items-center gap-3" aria-label="RideBD home">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-dark"><Bike size={24} strokeWidth={2.2} /></span>
                <span className="text-2xl font-extrabold tracking-[-0.06em]">Ride<span className="text-brand-amber">BD</span></span>
              </a>
              <p className="mt-3 max-w-md text-sm leading-6 text-white/75">
                {isBangla ? "আপনার পরবর্তী যাত্রা শুরু হোক সঠিক তথ্য ও নিজের সিদ্ধান্ত দিয়ে।" : "Find your next ride with clear information and the confidence to decide at your own pace."}
              </p>
              <div className="mt-3 flex items-center gap-2" aria-label={isBangla ? "সামাজিক যোগাযোগমাধ্যম" : "Social media"}>
                <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-white/75 transition hover:border-white/50 hover:bg-white/10 hover:text-white">
                  <Facebook size={17} aria-hidden="true" />
                </a>
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-white/75 transition hover:border-white/50 hover:bg-white/10 hover:text-white">
                  <Instagram size={17} aria-hidden="true" />
                </a>
                <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube" className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-white/75 transition hover:border-white/50 hover:bg-white/10 hover:text-white">
                  <Youtube size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={navigateToResults}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-bold text-brand-dark transition hover:bg-brand-canvas"
              >
                {isBangla ? "বাইক দেখুন" : "Browse bikes"} <ArrowRight size={16} />
              </button>
              <button
                onClick={openSellModal}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/30 px-5 text-sm font-bold text-white transition hover:border-white hover:bg-white/10"
              >
                {isBangla ? "বাইক বিক্রি করুন" : "Sell your bike"} <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-5 py-6 sm:grid-cols-3 sm:gap-y-6 lg:py-7">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-brand-amber">{isBangla ? "ঘুরে দেখুন" : "Explore"}</h2>
              <ul className="mt-2.5 space-y-1 text-sm text-white/75">
                <li><button onClick={navigateToResults} className="min-h-10 text-left transition hover:text-white">{isBangla ? "সব বাইক" : "Browse all bikes"}</button></li>
                <li><a href="?page=how" onClick={navigateToHow} className="inline-flex min-h-10 items-center transition hover:text-white">{isBangla ? "যেভাবে কাজ করে" : "How it works"}</a></li>
                <li><a href="?page=inspection" onClick={navigateToInspection} className="inline-flex min-h-10 items-center transition hover:text-white">{isBangla ? "স্বাধীন ইন্সপেকশন" : "Independent inspection"}</a></li>
              </ul>
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-brand-amber">{isBangla ? "বিক্রেতাদের জন্য" : "For sellers"}</h2>
              <ul className="mt-2.5 space-y-1 text-sm text-white/75">
                <li><button onClick={openSellModal} className="min-h-10 text-left transition hover:text-white">{isBangla ? "বিজ্ঞাপন তৈরি করুন" : "Create a bike listing"}</button></li>
                <li><a href="#safety" onClick={(event) => navigateToHomeSection(event, "safety")} className="inline-flex min-h-10 items-center transition hover:text-white">{isBangla ? "নিরাপদে কেনাবেচা" : "Buying & selling safely"}</a></li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-brand-amber">{isBangla ? "স্বচ্ছতা" : "Good to know"}</h2>
              <p className="mt-2.5 max-w-xs text-sm leading-6 text-white/75">
                {isBangla
                  ? "বিজ্ঞাপনের তথ্য প্রদর্শনমূলক, বাস্তব অফার নয়। RideBD লেনদেন, পেমেন্ট বা এসক্রো পরিচালনা করে না।"
                  : "Listings shown are illustrative, not live offers. RideBD does not handle transactions, payments, or escrow."}
              </p>
              <a href="https://brta.gov.bd/" target="_blank" rel="noreferrer" className="mt-1 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-white transition hover:text-brand-amber">
                {isBangla ? "BRTA-এর তথ্য দেখুন" : "Check current BRTA guidance"} <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="border-y border-white/15 py-5 sm:py-6">
            <NewsletterForm isBangla={isBangla} />
          </div>

          <div className="flex flex-col gap-3 border-t border-white/15 py-4 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 RideBD · {isBangla ? "সর্বস্বত্ব সংরক্ষিত।" : "All rights reserved."}</p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <label className="relative flex min-h-10 items-center">
                <span className="sr-only">{isBangla ? "ভাষা নির্বাচন করুন" : "Choose language"}</span>
                <select
                  value={language}
                  onChange={(event) => setLanguage(event.target.value)}
                  className="min-h-10 appearance-none rounded-lg border border-white/25 bg-brand-dark py-1 pl-3 pr-8 text-xs font-semibold text-white"
                  aria-label={isBangla ? "ভাষা নির্বাচন করুন" : "Choose language"}
                >
                  <option value="en">English</option>
                  <option value="bn">বাংলা</option>
                </select>
                <ChevronDown size={12} className="pointer-events-none absolute right-2 text-white/70" />
              </label>
              <span>{isBangla ? "বিজ্ঞাপনের তথ্য প্রদর্শনমূলক · বাস্তব লেনদেন নয়" : "Illustrative listings · no live transactions"}</span>
            </div>
          </div>
        </div>
      </footer>

      {showCompareModal && comparedBikes.length >= 2 && (
        <Modal
          title={isBangla ? "বাইক তুলনা" : "Compare bikes"}
          onClose={() => setShowCompareModal(false)}
          size="max-w-5xl"
        >
          <div className="flex items-center justify-between border-b border-brand-line px-5 py-4 sm:px-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">{isBangla ? "প্রদর্শনমূলক বিজ্ঞাপনের তথ্য" : "Illustrative listing details"}</p>
              <h2 className="mt-1 text-xl font-extrabold tracking-[-0.03em]">{isBangla ? "বাইক তুলনা করুন" : "Compare bikes"}</h2>
            </div>
            <button onClick={() => setShowCompareModal(false)} aria-label={isBangla ? "তুলনা বন্ধ করুন" : "Close comparison"} className="flex h-9 w-9 items-center justify-center rounded-lg text-brand-muted hover:bg-brand-canvas"><X size={18} /></button>
          </div>
          <div className="overflow-x-auto p-4 sm:p-6">
            <table className="table min-w-[680px]">
              <thead>
                <tr>
                  <th>{isBangla ? "তথ্য" : "Details"}</th>
                  {comparedBikes.map((bike) => (
                    <th key={bike.id} className="min-w-[190px]">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-bold text-brand-ink">{bike.title}</span>
                        <button onClick={() => toggleCompare(bike.id)} aria-label={`Remove ${bike.title} from comparison`} className="text-brand-muted hover:text-brand"><X size={15} /></button>
                      </div>
                      <img src={bike.image} alt="" className="mt-2 h-24 w-full rounded-lg object-cover" />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  [isBangla ? "দাম" : "Price", (bike) => formatPrice(bike.price)],
                  [isBangla ? "বছর" : "Year", (bike) => bike.year],
                  [isBangla ? "ইঞ্জিন" : "Engine", (bike) => `${bike.cc} cc`],
                  [isBangla ? "মাইলেজ" : "Mileage", (bike) => bike.mileage],
                  [isBangla ? "অবস্থা" : "Condition", (bike) => bike.condition],
                  [isBangla ? "অবস্থান" : "Location", (bike) => bike.location],
                  [isBangla ? "বিক্রেতার ধরন" : "Seller type", (bike) => bike.sellerType],
                ].map(([label, valueFor]) => (
                  <tr key={label}>
                    <th className="text-xs font-semibold text-brand-muted">{label}</th>
                    {comparedBikes.map((bike) => <td key={bike.id} className="text-sm font-medium">{valueFor(bike)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Modal>
      )}

      {showPostModal && (
        <Modal title="Create a bike listing" onClose={closeSellModal} size="max-w-3xl">
          <SellBikeWizard
            isBangla={isBangla}
            onClose={closeSellModal}
            notify={notify}
          />
        </Modal>
      )}

      {buyerAction && (
        <BuyerActionModal
          action={buyerAction.type}
          bike={buyerAction.bike}
          searchLabel={buyerAction.type === "save-search"
            ? activeFilters.length > 0
              ? activeFilters.map((filter) => filter.label).join(" · ")
              : "All motorcycles in Bangladesh"
            : ""}
          initialMethod={buyerAction.method}
          onClose={() => setBuyerAction(null)}
        />
      )}

      {showMobileFilters && (
        <div className="fixed inset-0 z-50 bg-[#10201e]/50 lg:hidden" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowMobileFilters(false); }}>
          <section role="dialog" aria-modal="true" aria-label={isBangla ? "ফিল্টার" : "Filters"} className="absolute bottom-0 max-h-[88vh] w-full overflow-y-auto rounded-t-2xl bg-white p-5 pb-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-bold"><SlidersHorizontal size={17} /> {isBangla ? "ফিল্টার" : "Filters"}{page === "results" && activeFilters.length > 0 && <span className="rounded-full bg-brand-canvas px-2 py-0.5 text-xs text-brand">{activeFilters.length}</span>}</h2>
              <button onClick={() => setShowMobileFilters(false)} aria-label={isBangla ? "ফিল্টার বন্ধ করুন" : "Close filters"} className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-canvas"><X size={18} /></button>
            </div>
            {page === "results" ? searchFiltersContent : filtersContent}
            <button onClick={() => setShowMobileFilters(false)} className="mt-6 w-full rounded-lg bg-brand py-3 text-sm font-semibold text-white">
              {page === "results"
                ? (isBangla ? `ফিল্টার প্রয়োগ করুন · ${activeFilters.length} নির্বাচিত` : `Apply filters · ${activeFilters.length} selected`)
                : (isBangla ? `${filteredBikes.length} টি বাইক দেখুন` : `Show ${filteredBikes.length} bikes`)}
            </button>
          </section>
        </div>
      )}

      {toast && (
        <div role="status" className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-xl bg-brand-ink px-4 py-3 text-sm font-medium text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
