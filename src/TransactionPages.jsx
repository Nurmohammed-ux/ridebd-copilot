import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CircleAlert,
  ClipboardCheck,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";

const tealButton = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50";
const outlineButton = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-brand-line bg-white px-4 text-sm font-semibold text-brand hover:border-brand";

function price(amount) {
  return `৳${new Intl.NumberFormat("en-BD").format(amount)}`;
}

function readDraft(key, fallback) {
  try {
    const saved = window.sessionStorage.getItem(key);
    return saved ? { ...fallback, ...JSON.parse(saved) } : fallback;
  } catch (error) {
    console.error("Could not restore transaction draft:", error);
    return fallback;
  }
}

function useDraft(key, value) {
  useEffect(() => {
    try {
      window.sessionStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Could not save transaction draft:", error);
    }
  }, [key, value]);
}

function BikeSummary({ bike, compact = false }) {
  return (
    <div className={`flex gap-3 ${compact ? "" : "rounded-xl border border-brand-line bg-white p-3"}`}>
      <img src={bike.image} alt={`${bike.title}, fictional sample listing`} className="h-20 w-24 shrink-0 rounded-lg object-cover sm:h-24 sm:w-32" />
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wide text-brand">{bike.brand} · {bike.year}</p>
        <h2 className="mt-1 truncate font-extrabold">{bike.title}</h2>
        <p className="mt-1 flex items-center gap-1 text-xs text-brand-muted"><MapPin size={13} />{bike.location}</p>
        <p className="mt-2 text-sm font-extrabold">{price(bike.price)} <span className="font-medium text-brand-muted">· {bike.sellerType}</span></p>
      </div>
    </div>
  );
}

function PageIntro({ eyebrow, title, copy, onBack }) {
  return (
    <div className="mb-6">
      <button type="button" onClick={onBack} className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark">
        <ArrowLeft size={16} /> Back to bike
      </button>
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">{eyebrow}</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.045em] sm:text-4xl">{title}</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-brand-muted">{copy}</p>
    </div>
  );
}

function PrototypeNote() {
  return (
    <div className="flex gap-3 rounded-xl border border-brand-line bg-brand-canvas p-4 text-sm leading-6 text-brand-muted">
      <CircleAlert size={18} className="mt-0.5 shrink-0 text-[#9A6700]" />
      <p><strong className="text-brand-ink">Prototype only.</strong> Requests and order states stay in this browser. Transactions need a backend, legal review, and a suitable authorized payment partner before launch.</p>
    </div>
  );
}

export function ReservationPage({ bike, onBack, onSignIn, onInspection, signedIn, user }) {
  const key = `ridebd-reservation-${bike.id}`;
  const defaults = {
    name: user?.name || "",
    phone: "",
    date: "",
    time: "",
    note: "",
    status: "form",
  };
  const [form, setForm] = useState(() => readDraft(key, defaults));
  const [error, setError] = useState("");
  useDraft(key, form);
  const update = (name, value) => setForm((current) => ({ ...current, [name]: value }));
  const validPhone = /^(?:\+?88)?01[3-9]\d{8}$/.test(form.phone.replace(/[\s-]/g, ""));

  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !validPhone || !form.date || !form.time) {
      setError(!form.name.trim() ? "Enter your name." : !validPhone ? "Enter a valid Bangladesh mobile number." : "Choose a preferred viewing date and time.");
      return;
    }
    setError("");
    update("status", "pending");
  };

  const setStatus = (status) => update("status", status);
  const previewAcceptance = () => {
    const exampleExpiry = new Date(Date.now() + 48 * 60 * 60 * 1000)
      .toLocaleString("en-BD", { dateStyle: "medium", timeStyle: "short" });
    update("sampleHoldExpiresAt", exampleExpiry);
    setStatus("accepted");
  };
  const statusContent = {
    pending: ["Request submitted · pending", "This is a local prototype request. The seller has not been notified and the bike is not reserved."],
    accepted: ["Seller accepted · sample state", "The seller’s acceptance and hold period below are fictional examples, not real reservation terms."],
    declined: ["Request declined · sample state", "This is a sample outcome only. No seller response was received."],
    expired: ["Request expired · sample state", "This is a sample outcome only. No real hold or expiry was created."],
    cancelled: ["Request cancelled", "The local prototype request is marked cancelled. No payment was made."],
  };

  return (
    <section className="min-h-[70vh] bg-brand-canvas">
      <div className="mx-auto max-w-[1080px] px-4 py-6 sm:px-6 sm:py-9 lg:px-8">
        <PageIntro eyebrow="Bike reservation · separate from purchase" title={form.status === "form" ? "Request a reservation" : statusContent[form.status][0]} copy={form.status === "form" ? "Ask this fictional seller to hold a viewing for this bike. A request does not reserve it unless the seller accepts." : statusContent[form.status][1]} onBack={onBack} />
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-5">
            <section className="rounded-2xl border border-brand-line bg-white p-4 sm:p-6">
              <BikeSummary bike={bike} />
              {form.status === "form" ? (
                <form onSubmit={submit} className="mt-6 space-y-4">
                  {!signedIn && (
                    <p className="rounded-lg bg-brand-canvas p-3 text-xs leading-5 text-brand-muted">
                      You can continue without an account. <button type="button" onClick={onSignIn} className="font-bold text-brand underline underline-offset-2">Sign in</button> to use your RideBD account.
                    </p>
                  )}
                  <p className="rounded-lg border border-brand-line p-3 text-xs leading-5 text-brand-muted">No real hold duration is configured for this sample listing. The seller must disclose the actual expiry before accepting a request. Example expiry shown in sample states is fictional.</p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-semibold">Your name
                      <input required autoComplete="name" value={form.name} onChange={(event) => update("name", event.target.value)} className="input input-bordered mt-1.5 h-12 w-full border-brand-line bg-white" />
                    </label>
                    <label className="block text-sm font-semibold">Bangladesh mobile number
                      <input required type="tel" autoComplete="tel" placeholder="01XXXXXXXXX" value={form.phone} onChange={(event) => update("phone", event.target.value)} className="input input-bordered mt-1.5 h-12 w-full border-brand-line bg-white" />
                    </label>
                    <label className="block text-sm font-semibold">Preferred viewing date
                      <input required type="date" min={new Date().toLocaleDateString("en-CA")} value={form.date} onChange={(event) => update("date", event.target.value)} className="input input-bordered mt-1.5 h-12 w-full border-brand-line bg-white" />
                    </label>
                    <label className="block text-sm font-semibold">Preferred time
                      <input required type="time" value={form.time} onChange={(event) => update("time", event.target.value)} className="input input-bordered mt-1.5 h-12 w-full border-brand-line bg-white" />
                    </label>
                  </div>
                  <label className="block text-sm font-semibold">Optional note to seller
                    <textarea rows="3" maxLength="400" value={form.note} onChange={(event) => update("note", event.target.value)} placeholder="e.g. I’d like to see the bike and ask about its service history." className="textarea textarea-bordered mt-1.5 w-full border-brand-line bg-white" />
                  </label>
                  {error && <p role="alert" className="text-sm font-semibold text-[#B42318]">{error}</p>}
                  <button type="submit" className={`${tealButton} w-full sm:w-auto`}>Send reservation request <ArrowRight size={16} /></button>
                </form>
              ) : (
                <div className="mt-6">
                  <div className="rounded-xl border border-brand-line bg-brand-canvas p-4">
                    <p className="text-sm font-bold">Request summary</p>
                    <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                      <div><dt className="text-brand-muted">Contact</dt><dd className="font-semibold">{form.name} · {form.phone}</dd></div>
                      <div><dt className="text-brand-muted">Preferred viewing</dt><dd className="font-semibold">{form.date} · {form.time}</dd></div>
                    </dl>
                    {form.note && <p className="mt-3 text-sm text-brand-muted">{form.note}</p>}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(form.status === "pending" || form.status === "accepted") && <button type="button" onClick={() => setStatus("cancelled")} className={outlineButton}>{form.status === "accepted" ? "Cancel reservation" : "Cancel request"}</button>}
                    {form.status === "accepted" && <button type="button" onClick={() => setStatus("expired")} className={outlineButton}>Preview expired state</button>}
                    {form.status === "declined" || form.status === "expired" || form.status === "cancelled" ? <button type="button" onClick={() => setStatus("form")} className={outlineButton}>Start another request</button> : null}
                    <button type="button" onClick={onBack} className={outlineButton}><Phone size={15} /> Return to seller contact</button>
                    <button type="button" onClick={onInspection} className={outlineButton}><ClipboardCheck size={15} /> Optional inspection</button>
                  </div>
                  {form.status === "pending" && (
                    <details className="mt-5 rounded-xl border border-brand-line p-4">
                      <summary className="cursor-pointer text-sm font-bold">Preview sample seller responses</summary>
                      <p className="mt-2 text-xs leading-5 text-brand-muted">These controls only demonstrate possible UI states; they do not represent a seller response.</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button type="button" onClick={previewAcceptance} className={outlineButton}>Preview accepted</button>
                        <button type="button" onClick={() => setStatus("declined")} className={outlineButton}>Preview declined</button>
                        <button type="button" onClick={() => setStatus("expired")} className={outlineButton}>Preview expired</button>
                      </div>
                    </details>
                  )}
                  {form.status === "accepted" && <p className="mt-4 rounded-lg border border-brand-line bg-brand-canvas p-3 text-xs leading-5 text-brand-muted"><Clock3 size={14} className="mr-1 inline" /> Fictional example hold expiry: {form.sampleHoldExpiresAt || "not set"}. This is a demo timestamp only, not a real hold; actual duration and terms must be disclosed before acceptance.</p>}
                </div>
              )}
            </section>
            <section className="rounded-2xl border border-brand-line bg-white p-5">
              <h2 className="font-bold">Reservation deposit</h2>
              <p className="mt-1 text-sm leading-6 text-brand-muted">No deposit required in this fictional example. Deposit features are not active.</p>
              <div className="mt-3 rounded-lg bg-brand-canvas p-3 text-xs leading-5 text-brand-muted">
                <strong className="text-brand-ink">Optional future configuration concept — not offered:</strong> example BDT 5,000; illustrative refundable status subject to cancellation before seller acceptance; example expiry 24 hours; provider not selected. No consent or payment is requested or collected.
              </div>
            </section>
            <PrototypeNote />
          </div>
          <aside className="space-y-4 lg:sticky lg:top-5">
            <section className="rounded-2xl border border-brand-line bg-white p-5">
              <h2 className="flex items-center gap-2 font-bold"><CalendarDays size={17} className="text-brand" /> Request summary</h2>
              <p className="mt-3 text-xs text-brand-muted">Asking price · BDT</p>
              <p className="mt-1 text-2xl font-extrabold">{price(bike.price)}</p>
              <p className="mt-3 text-sm leading-6 text-brand-muted">Your request is not a reservation until the seller accepts. It does not transfer ownership or guarantee the bike’s condition.</p>
              {form.status === "accepted" && <p className="mt-3 rounded-lg bg-brand-canvas p-3 text-xs font-semibold">Sample hold expiry: {form.sampleHoldExpiresAt || "not set"} (fictional example only).</p>}
            </section>
            <p className="px-1 text-xs leading-5 text-brand-muted">Use the contact actions on the listing to arrange details directly. Never send a deposit based only on a message or photo.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}

const checkoutSteps = ["Bike & seller", "Buyer & handover", "Price & payment", "Review"];
const handoverOptions = [
  { value: "meet", label: "Meet the seller in person", fee: 0, note: "No handover charge in this fictional sample." },
  { value: "collect", label: "Collect from a sample meeting point", fee: 1500, note: "Sample estimate: ৳1,500; not an official or confirmed fee." },
  { value: "delivery", label: "Request sample local delivery", fee: 2500, note: "Sample estimate: ৳2,500; availability and price are unconfirmed." },
];

export function CheckoutPage({ bike, onBack, onSignIn, onInspection, signedIn, user }) {
  const key = `ridebd-checkout-${bike.id}`;
  const defaults = {
    step: 0, name: user?.name || "", phone: "", district: "", handover: "meet",
    inspection: false, payment: "direct", terms: false, status: "form", orderRef: "",
  };
  const [form, setForm] = useState(() => readDraft(key, defaults));
  const [error, setError] = useState("");
  useDraft(key, form);
  const update = (name, value) => setForm((current) => ({ ...current, [name]: value }));
  const handover = handoverOptions.find((option) => option.value === form.handover) || handoverOptions[0];
  const activeBike = form.adjustedPrice ? { ...bike, price: form.adjustedPrice } : bike;
  const total = activeBike.price + handover.fee;
  const validPhone = /^(?:\+?88)?01[3-9]\d{8}$/.test(form.phone.replace(/[\s-]/g, ""));
  const changeStep = (step) => { setError(""); update("step", step); };

  const continueStep = () => {
    setError("");
    if (form.step === 1 && (!form.name.trim() || !validPhone || !form.district.trim())) {
      setError(!form.name.trim() ? "Enter your name." : !validPhone ? "Enter a valid Bangladesh mobile number." : "Enter your district.");
      return;
    }
    if (form.step === 2 && !form.terms) {
      setError("Review and accept the prototype terms placeholders to continue.");
      return;
    }
    changeStep(Math.min(form.step + 1, checkoutSteps.length - 1));
  };

  const placeOrder = () => {
    if (!form.terms || !form.name.trim() || !validPhone || !form.district.trim()) {
      setError(!form.name.trim() || !validPhone || !form.district.trim()
        ? "Review the required buyer details before placing the order request."
        : "Review and accept the prototype terms before placing the order request.");
      update("step", !form.name.trim() || !validPhone || !form.district.trim() ? 1 : 2);
      return;
    }
    update("orderRef", `RB-DEMO-${String(bike.id).padStart(2, "0")}-${Date.now().toString().slice(-5)}`);
    update("status", "pending");
    setError("");
  };

  const setPreviewStatus = (status) => {
    update("status", status);
    if (status === "price-changed") update("revisedPrice", activeBike.price + 5000);
  };
  const statusTitles = {
    pending: "Order request · pending seller confirmation",
    unavailable: "Bike unavailable · sample state",
    "price-changed": "Price changed · sample state",
    "payment-pending": "Payment pending · sample state",
    "payment-failed": "Payment failed · sample state",
    cancelled: "Order request cancelled",
  };

  return (
    <section className="min-h-[70vh] bg-brand-canvas">
      <div className="mx-auto max-w-[1120px] px-4 py-6 sm:px-6 sm:py-9 lg:px-8">
        <PageIntro eyebrow="Purchase checkout · not a reservation" title={form.status === "form" ? "Purchase this bike" : statusTitles[form.status]} copy={form.status === "form" ? "Review the bike, add only the details needed for contact and handover, then submit an order request. No payment is processed here." : form.status === "pending" ? "Your local prototype request is awaiting seller confirmation. No payment was made and the order is not confirmed." : "This is a prototype status preview, not a live availability or payment result."} onBack={onBack} />
        {form.status === "form" ? (
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_330px]">
            <div className="space-y-5">
              <div aria-label="Checkout progress" className="grid grid-cols-4 gap-2">
                {checkoutSteps.map((label, index) => (
                  <div key={label} aria-current={index === form.step ? "step" : undefined} className={`rounded-lg px-2 py-2 text-center text-[11px] font-bold sm:text-xs ${index === form.step ? "bg-brand text-white" : index < form.step ? "bg-white text-brand" : "border border-brand-line bg-white text-brand-muted"}`}>
                    <span className="block">{index + 1}</span><span className="hidden sm:inline">{label}</span>
                  </div>
                ))}
              </div>
              {form.step === 0 && (
                <section className="rounded-2xl border border-brand-line bg-white p-4 sm:p-6">
                  <h2 className="text-lg font-extrabold">1. Review bike and seller</h2>
                  <BikeSummary bike={activeBike} />
                  <div className="mt-4 rounded-lg bg-brand-canvas p-4 text-sm">
                    <p className="font-bold">Seller · {bike.seller} (fictional)</p>
                    <p className="mt-1 text-xs leading-5 text-brand-muted">Seller contact details are not supplied in sample listings. Contact can be arranged from the bike detail page.</p>
                    <p className="mt-3 font-semibold">Asking price: {price(activeBike.price)}</p>
                  </div>
                  <p className="mt-4 text-xs leading-5 text-brand-muted">Availability and price cannot be checked live in this prototype. Confirm both with the seller before making arrangements.</p>
                  {form.adjustedPrice && <p className="mt-3 rounded-lg bg-brand-canvas p-3 text-xs leading-5 text-brand-muted">Updated sample price applied for review: <strong>{price(activeBike.price)}</strong>. Confirm this amount directly with the seller before proceeding.</p>}
                </section>
              )}
              {form.step === 1 && (
                <section className="space-y-4 rounded-2xl border border-brand-line bg-white p-4 sm:p-6">
                  <h2 className="text-lg font-extrabold">2. Buyer details and handover</h2>
                  {!signedIn && <p className="rounded-lg bg-brand-canvas p-3 text-xs text-brand-muted">Continue without an account, or <button type="button" onClick={onSignIn} className="font-bold text-brand underline underline-offset-2">sign in</button> and return here.</p>}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-semibold">Your name
                      <input required autoComplete="name" value={form.name} onChange={(event) => update("name", event.target.value)} className="input input-bordered mt-1.5 h-12 w-full border-brand-line bg-white" />
                    </label>
                    <label className="block text-sm font-semibold">Bangladesh mobile number
                      <input required type="tel" autoComplete="tel" placeholder="01XXXXXXXXX" value={form.phone} onChange={(event) => update("phone", event.target.value)} className="input input-bordered mt-1.5 h-12 w-full border-brand-line bg-white" />
                    </label>
                    <label className="block text-sm font-semibold sm:col-span-2">District
                      <input required autoComplete="address-level1" placeholder="e.g. Dhaka" value={form.district} onChange={(event) => update("district", event.target.value)} className="input input-bordered mt-1.5 h-12 w-full border-brand-line bg-white" />
                    </label>
                  </div>
                  <fieldset>
                    <legend className="mb-2 text-sm font-bold">Handover preference · sample options</legend>
                    <div className="space-y-2">
                      {handoverOptions.map((option) => (
                        <label key={option.value} className={`flex cursor-pointer gap-3 rounded-xl border p-3 ${form.handover === option.value ? "border-brand bg-brand-canvas" : "border-brand-line"}`}>
                          <input type="radio" name="handover" value={option.value} checked={form.handover === option.value} onChange={() => update("handover", option.value)} className="radio radio-primary radio-sm mt-0.5" />
                          <span><span className="block text-sm font-semibold">{option.label}</span><span className="mt-0.5 block text-xs text-brand-muted">{option.note}</span></span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-brand-line p-3 text-sm">
                    <input type="checkbox" checked={form.inspection} onChange={(event) => update("inspection", event.target.checked)} className="checkbox checkbox-primary checkbox-sm mt-0.5" />
                    <span><strong>Optional independent inspection</strong><span className="mt-0.5 block text-xs text-brand-muted">Informational report only; not a guarantee or legal certification. <button type="button" onClick={onInspection} className="font-semibold text-brand underline">View inspection options</button></span></span>
                  </label>
                </section>
              )}
              {form.step === 2 && (
                <section className="space-y-4 rounded-2xl border border-brand-line bg-white p-4 sm:p-6">
                  <h2 className="text-lg font-extrabold">3. Price, fees and payment preference</h2>
                  <p className="text-sm leading-6 text-brand-muted">All figures below are fictional prototype estimates, not official or confirmed charges. Verify them with the seller before proceeding.</p>
                  <div className="divide-y divide-brand-line rounded-xl border border-brand-line px-4">
                    <div className="flex justify-between gap-3 py-3 text-sm"><span>Bike asking price</span><strong>{price(activeBike.price)}</strong></div>
                    <div className="flex justify-between gap-3 py-3 text-sm"><span>Handover estimate · {handover.label}</span><strong>{price(handover.fee)}</strong></div>
                    <div className="flex justify-between gap-3 py-3 text-sm"><span>Platform / processing fee</span><span className="text-right font-semibold">Not configured in sample</span></div>
                    <div className="flex justify-between gap-3 py-3 text-sm font-extrabold"><span>Estimated total</span><span>{price(total)}</span></div>
                  </div>
                  <p className="text-xs leading-5 text-brand-muted">The sample total excludes any unconfigured charges. Confirm the full amount directly with the seller before arranging payment.</p>
                  <fieldset>
                    <legend className="mb-2 text-sm font-bold">Payment method · prototype preference</legend>
                    <label className="flex cursor-pointer gap-3 rounded-xl border border-brand p-4">
                      <input type="radio" name="payment" checked={form.payment === "direct"} onChange={() => update("payment", "direct")} className="radio radio-primary radio-sm mt-0.5" />
                      <span><strong className="block text-sm">Pay the seller directly at handover</strong><span className="mt-1 block text-xs leading-5 text-brand-muted">No payment is collected by RideBD. This is a sample preference, not a payment instruction or processed transaction.</span></span>
                    </label>
                    <label className="mt-2 flex cursor-not-allowed gap-3 rounded-xl border border-brand-line bg-brand-canvas p-4 opacity-70">
                      <input type="radio" name="payment-disabled" disabled className="radio radio-sm mt-0.5" />
                      <span><strong className="block text-sm">Online payment · not enabled</strong><span className="mt-1 block text-xs leading-5 text-brand-muted">Authorized partner and transaction model are not configured. No online payment or escrow is available.</span></span>
                    </label>
                  </fieldset>
                  <div className="rounded-lg border border-brand-line p-3 text-xs leading-5 text-brand-muted">
                    <p><strong className="text-brand-ink">Terms placeholder:</strong> cancellation, fees and refund terms require business/legal confirmation before launch.</p>
                    <p className="mt-1"><strong className="text-brand-ink">Ownership:</strong> an order request or payment does not transfer ownership. <a className="font-semibold text-brand underline" href="https://brta.gov.bd/" target="_blank" rel="noreferrer">Check current BRTA requirements</a>.</p>
                  </div>
                  <label className="flex cursor-pointer items-start gap-3 text-sm">
                    <input type="checkbox" checked={form.terms} onChange={(event) => update("terms", event.target.checked)} className="checkbox checkbox-primary checkbox-sm mt-0.5" />
                    <span>I understand this is a prototype order request, figures are examples, and no payment or transfer takes place here.</span>
                  </label>
                </section>
              )}
              {form.step === 3 && (
                <section className="rounded-2xl border border-brand-line bg-white p-4 sm:p-6">
                  <h2 className="text-lg font-extrabold">4. Review and place order request</h2>
                  <BikeSummary bike={activeBike} />
                  <dl className="mt-4 divide-y divide-brand-line rounded-xl border border-brand-line px-4">
                    <div className="flex justify-between gap-3 py-3 text-sm"><dt>Buyer</dt><dd className="text-right font-semibold">{form.name} · {form.phone}</dd></div>
                    <div className="flex justify-between gap-3 py-3 text-sm"><dt>District / handover</dt><dd className="text-right font-semibold">{form.district} · {handover.label}</dd></div>
                    <div className="flex justify-between gap-3 py-3 text-sm"><dt>Inspection</dt><dd className="text-right font-semibold">{form.inspection ? "Optional request noted" : "Not requested"}</dd></div>
                    <div className="flex justify-between gap-3 py-3 text-sm"><dt>Payment</dt><dd className="text-right font-semibold">Direct to seller at handover</dd></div>
                    <div className="flex justify-between gap-3 py-3 text-sm"><dt>Platform / processing fee</dt><dd className="text-right font-semibold">Not configured in sample</dd></div>
                    <div className="flex justify-between gap-3 py-3 text-sm font-extrabold"><dt>Estimated total · sample</dt><dd>{price(total)}</dd></div>
                  </dl>
                  <p className="mt-4 rounded-lg bg-brand-canvas p-3 text-xs leading-5 text-brand-muted">Submitting creates only a local prototype request. It does not confirm the seller, reserve the bike, process payment, or transfer ownership.</p>
                  <button type="button" onClick={placeOrder} className={`${tealButton} mt-5 w-full sm:w-auto`}>Place order request <Check size={16} /></button>
                </section>
              )}
              {error && <p role="alert" className="rounded-lg bg-white p-3 text-sm font-semibold text-[#B42318]">{error}</p>}
              {form.step < 3 && (
                <div className="flex gap-3">
                  {form.step > 0 && <button type="button" onClick={() => changeStep(form.step - 1)} className={`${outlineButton} flex-1 sm:flex-none`}>Back</button>}
                  <button type="button" onClick={() => form.step === 0 ? changeStep(1) : continueStep()} className={`${tealButton} flex-1 sm:flex-none`}>
                    {form.step === 2 ? "Review order" : "Continue"} <ArrowRight size={16} />
                  </button>
                </div>
              )}
              <PrototypeNote />
            </div>
            <aside className="rounded-2xl border border-brand-line bg-white p-4 lg:sticky lg:top-5">
              <h2 className="mb-3 text-sm font-extrabold">Order summary · sample</h2>
              <BikeSummary bike={activeBike} compact />
              <div className="mt-4 space-y-2 border-t border-brand-line pt-3 text-sm">
                <div className="flex justify-between gap-3"><span>Bike price</span><strong>{price(activeBike.price)}</strong></div>
                <div className="flex justify-between gap-3"><span>Handover · sample</span><strong>{price(handover.fee)}</strong></div>
                <div className="flex justify-between gap-3"><span>Platform / processing fee</span><strong className="text-right">Not configured</strong></div>
                <div className="flex justify-between gap-3 border-t border-brand-line pt-3 font-extrabold"><span>Estimated total</span><span>{price(total)}</span></div>
              </div>
              <p className="mt-3 text-[11px] leading-5 text-brand-muted">Example only; not official charges or a final quote.</p>
            </aside>
          </div>
        ) : (
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_330px]">
            <section className="rounded-2xl border border-brand-line bg-white p-5 sm:p-7">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-canvas text-brand"><ShieldCheck size={20} /></span>
                <div><p className="text-xs font-bold uppercase tracking-wide text-brand">Prototype order details · {form.orderRef || "sample"}</p><h2 className="mt-1 text-xl font-extrabold">{statusTitles[form.status]}</h2></div>
              </div>
              <p className="mt-4 text-sm leading-6 text-brand-muted">
                {form.status === "pending" ? "Seller confirmation is pending in this local demo. No payment is due online or processed. Ask the seller to confirm current availability, price, and handover directly." :
                  form.status === "unavailable" ? "The sample listing is marked unavailable in this preview. No request or payment was sent." :
                    form.status === "price-changed" ? `A fictional updated asking price is ${price(form.revisedPrice || activeBike.price + 5000)}. Review and reconfirm with the seller; this is not a live price update.` :
                      form.status === "payment-pending" ? "This is a sample pending-payment screen only. There is no authorized payment partner connected and no payment attempt exists." :
                        form.status === "payment-failed" ? "This is a sample failed-payment screen only. No real payment was attempted and no funds were taken." :
                          "The local prototype order request has been cancelled. No payment was made."}
              </p>
              <div className="mt-5"><BikeSummary bike={activeBike} /></div>
              <dl className="mt-4 divide-y divide-brand-line rounded-xl border border-brand-line px-4">
                <div className="flex justify-between gap-3 py-3 text-sm"><dt>Buyer</dt><dd className="text-right font-semibold">{form.name} · {form.phone}</dd></div>
                <div className="flex justify-between gap-3 py-3 text-sm"><dt>Handover preference</dt><dd className="text-right font-semibold">{handover.label}</dd></div>
                <div className="flex justify-between gap-3 py-3 text-sm"><dt>Payment recipient / timing</dt><dd className="text-right font-semibold">Seller directly · at handover (sample)</dd></div>
              </dl>
              <div className="mt-5 flex flex-wrap gap-2">
                {form.status === "pending" && <button type="button" onClick={() => setPreviewStatus("cancelled")} className={outlineButton}>Cancel request</button>}
                {form.status === "price-changed" && <button type="button" onClick={() => { update("adjustedPrice", form.revisedPrice); update("status", "form"); update("step", 0); }} className={outlineButton}>Review updated sample price</button>}
                {(form.status === "unavailable" || form.status === "payment-failed" || form.status === "cancelled") && <button type="button" onClick={() => { update("status", "form"); changeStep(0); }} className={outlineButton}>Return to review</button>}
                <button type="button" onClick={onBack} className={outlineButton}><MessageCircle size={15} /> Seller contact options</button>
                <button type="button" onClick={onInspection} className={outlineButton}><ClipboardCheck size={15} /> Optional inspection</button>
              </div>
              <details className="mt-6 rounded-xl border border-brand-line p-4">
                <summary className="cursor-pointer text-sm font-bold">Preview other prototype order states</summary>
                <p className="mt-2 text-xs leading-5 text-brand-muted">These previews are not transaction results. A real successful-payment state must only appear after confirmed payment from an authorized provider; no success state is simulated here.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button type="button" onClick={() => setPreviewStatus("unavailable")} className={outlineButton}>Unavailable / reserved</button>
                  <button type="button" onClick={() => setPreviewStatus("price-changed")} className={outlineButton}>Price changed</button>
                  <button type="button" onClick={() => setPreviewStatus("payment-pending")} className={outlineButton}>Payment pending</button>
                  <button type="button" onClick={() => setPreviewStatus("payment-failed")} className={outlineButton}>Payment failed</button>
                </div>
              </details>
            </section>
            <aside className="rounded-2xl border border-brand-line bg-white p-4 lg:sticky lg:top-5">
              <h2 className="mb-3 text-sm font-extrabold">Order detail · fictional sample</h2>
              <BikeSummary bike={activeBike} compact />
              <div className="mt-4 space-y-2 border-t border-brand-line pt-3 text-sm">
                <div className="flex justify-between gap-3"><span>Bike price</span><strong>{price(activeBike.price)}</strong></div>
                <div className="flex justify-between gap-3"><span>Handover estimate</span><strong>{price(handover.fee)}</strong></div>
                <div className="flex justify-between gap-3"><span>Platform / processing fee</span><strong className="text-right">Not configured</strong></div>
                <div className="flex justify-between gap-3 border-t border-brand-line pt-3 font-extrabold"><span>Estimated total</span><span>{price(total)}</span></div>
              </div>
              <p className="mt-3 text-[11px] leading-5 text-brand-muted">Nothing has been charged. Order submission does not transfer ownership. <a href="https://brta.gov.bd/" target="_blank" rel="noreferrer" className="font-semibold text-brand underline">Check current BRTA requirements</a>.</p>
            </aside>
            <div className="lg:col-span-2"><PrototypeNote /></div>
          </div>
        )}
      </div>
    </section>
  );
}
