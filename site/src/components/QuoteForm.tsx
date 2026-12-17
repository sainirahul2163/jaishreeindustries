"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { sendEnquiry, type EnquiryState } from "@/app/quote/actions";
import { productsByFamily } from "@/lib/products";
import { contact, whatsappUrl } from "@/lib/site";
import { track } from "@/lib/track";
import { ButtonLink, WhatsAppIcon } from "./ui";

const field =
  "w-full rounded-md border border-border-strong bg-background px-3.5 py-2.5 text-sm text-white placeholder:text-muted focus:border-brand focus:outline-none";
const labelCls = "block text-xs uppercase tracking-wider text-muted";

const EMPTY: EnquiryState = { status: "idle" };

/**
 * The site's one enquiry path.
 *
 * Every route that collects an enquiry ends here — the quote page, the
 * contact page, and the two tools, which hand over their computed spec in
 * the URL hash. One form means one server action, one email format and one
 * place for a bug to live.
 *
 * `source` names where this copy of the form sits; a tool can override it
 * through the hash. It rides along to the plant's inbox so a reply can start
 * from what the buyer was actually looking at.
 */
export function QuoteForm({ source = "Quote page" }: { source?: string }) {
  const [origin, setOrigin] = useState(source);
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    product: productsByFamily[0].products[0].name,
    material: "",
    thickness: "",
    size: "",
    quantity: "",
    details: "",
  });

  const [state, action, pending] = useActionState(sendEnquiry, EMPTY);

  /* A spec arrives from the tools in the hash rather than the query string:
     the hash never reaches the server, so /quote stays a static page instead
     of becoming a dynamic one for the sake of a prefill. Read after mount,
     which also keeps it clear of hydration. */
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const params = new URLSearchParams(hash);
    const spec = params.get("spec");
    const from = params.get("from");
    /* Setting state from an effect is what the rule warns about, and it is
       the right tool here: the hash is browser-only state that does not
       exist during render on the server, so seeding it any earlier would be
       a hydration mismatch. Runs once, on mount. */
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (spec) setForm((f) => (f.details ? f : { ...f, details: spec }));
    if (from) setOrigin(from);
  }, []);


  const set = (k: keyof typeof form) => (v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const line = (label: string, value: string) =>
    value.trim() ? `${label}: ${value.trim()}` : null;

  const message = useMemo(
    () =>
      [
        `*Enquiry — Jai Shree Industries*`,
        ``,
        line("Name", form.name),
        line("Company", form.company),
        line("Phone", form.phone),
        line("Email", form.email),
        ``,
        line("Product", form.product),
        line("Material", form.material),
        line("Thickness", form.thickness),
        line("Size", form.size),
        line("Quantity", form.quantity),
        form.details.trim() ? `` : null,
        line("Details", form.details),
      ]
        .filter((l): l is string => l !== null)
        .join("\n"),
    [form],
  );

  const ready = form.name.trim() !== "" && form.phone.trim() !== "";

  useEffect(() => {
    if (state.status === "sent") {
      track("quote_form_sent", { via: "email", product: form.product, source: origin });
    }
    // Only when the outcome changes, not on every keystroke.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.status]);

  /* ---------------- Sent ---------------- */
  if (state.status === "sent") {
    return (
      <div className="rounded-xl border border-ok/40 bg-surface p-7 md:p-9">
        <div className="flex items-start gap-4">
          <span
            className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ok/50 bg-ok/10 text-ok"
            aria-hidden="true"
          >
            ✓
          </span>
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-white">
              Thanks {form.name.trim().split(" ")[0] || ""} — we have your
              enquiry.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              It has landed in the Bhayandar plant&apos;s inbox. Someone reads
              it against the tooling and comes back the same working day, with
              material options, a price and a lead time — or with a question if
              the spec needs one.
            </p>
            {/* Only when there is an address to have sent it to — the action
                skips the receipt otherwise, and promising one that never
                arrives is worse than promising nothing. */}
            {/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) && (
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                A copy is on its way to{" "}
                <span className="text-white">{form.email.trim()}</span>. If it
                is not there in a minute, look in the spam folder.
              </p>
            )}
          </div>
        </div>

        <div className="mt-7 border-t border-border pt-7">
          <p className="text-xs uppercase tracking-wider text-muted">
            Want it moving faster?
          </p>
          <p className="mt-2 text-sm leading-relaxed text-secondary">
            Send the same enquiry on WhatsApp and you can attach the drawing to
            it — a DXF, a PDF, or a photograph of a sketch. That is usually the
            quickest way to a firm number.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={whatsappUrl(message)}
              external
              className="flex-1"
              onClick={() =>
                track("quote_whatsapp", { from: "quote-form-confirmation" })
              }
            >
              <WhatsAppIcon className="h-4 w-4" />
              Send on WhatsApp
            </ButtonLink>
            <ButtonLink
              href={`tel:${contact.phonePrimary}`}
              external
              variant="secondary"
              className="flex-1"
            >
              Call {contact.phonePrimaryDisplay}
            </ButtonLink>
          </div>
        </div>

        <dl className="mt-7 grid gap-4 border-t border-border pt-6 text-xs sm:grid-cols-3">
          <div>
            <dt className="uppercase tracking-wider text-muted">
              Call or WhatsApp
            </dt>
            <dd className="tnum mt-1.5 text-white">
              {contact.phonePrimaryDisplay}
            </dd>
          </div>
          <div>
            <dt className="uppercase tracking-wider text-muted">
              Call or WhatsApp
            </dt>
            <dd className="tnum mt-1.5 text-white">
              {contact.phoneSecondaryDisplay}
            </dd>
          </div>
          <div>
            <dt className="uppercase tracking-wider text-muted">Email</dt>
            <dd className="mt-1.5 break-all text-white">{contact.email}</dd>
          </div>
        </dl>
      </div>
    );
  }

  /* ---------------- Form ---------------- */
  const unconfigured = state.status === "unconfigured";

  return (
    <form action={action} className="rounded-xl border border-border bg-surface p-7 md:p-9">
      {/* Honeypot — off-screen rather than display:none, which some bots skip */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-0 h-0 overflow-hidden">
        <label htmlFor="q-website">Do not fill this in</label>
        <input id="q-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {/* Stamped once after mount, straight onto the DOM node: the action
          rejects anything submitted within two seconds of the form appearing,
          which no person can type but every bot does. Deliberately
          uncontrolled — seeding it during render would be a hydration
          mismatch, and it is evidence about the browser, not form state. */}
      {/* Which page or tool this enquiry came from — read in the email, not
          shown to the visitor. */}
      <input type="hidden" name="source" value={origin} readOnly />
      <input
        type="hidden"
        name="startedAt"
        ref={(el) => {
          if (el && !el.value) el.value = String(Date.now());
        }}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="q-name" className={labelCls}>
            Name <span className="text-brand">*</span>
          </label>
          <input
            id="q-name"
            name="name"
            required
            className={`${field} mt-2`}
            value={form.name}
            onChange={(e) => set("name")(e.target.value)}
            placeholder="Your name"
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="q-company" className={labelCls}>
            Company
          </label>
          <input
            id="q-company"
            name="company"
            className={`${field} mt-2`}
            value={form.company}
            onChange={(e) => set("company")(e.target.value)}
            placeholder="Company name"
            autoComplete="organization"
          />
        </div>
        <div>
          <label htmlFor="q-phone" className={labelCls}>
            Phone <span className="text-brand">*</span>
          </label>
          <input
            id="q-phone"
            name="phone"
            type="tel"
            required
            className={`${field} mt-2`}
            value={form.phone}
            onChange={(e) => set("phone")(e.target.value)}
            placeholder="+91 ..."
            autoComplete="tel"
          />
        </div>
        <div>
          <label htmlFor="q-email" className={labelCls}>
            Email
          </label>
          <input
            id="q-email"
            name="email"
            type="email"
            className={`${field} mt-2`}
            value={form.email}
            onChange={(e) => set("email")(e.target.value)}
            placeholder="you@company.com"
            autoComplete="email"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="q-product" className={labelCls}>
            Product
          </label>
          <select
            id="q-product"
            name="product"
            className={`${field} mt-2`}
            value={form.product}
            onChange={(e) => set("product")(e.target.value)}
          >
            {productsByFamily.map(({ family, products }) => (
              <optgroup key={family.slug} label={family.name}>
                {products.map((p) => (
                  <option key={p.slug} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-7 border-t border-border pt-7">
        <p className="text-xs uppercase tracking-wider text-muted">
          Specification — the more you give, the faster the quote
        </p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {(
            [
              ["material", "Material", "SS 316, Aluminium…"],
              ["thickness", "Thickness", "2 mm"],
              ["size", "Sheet size", "1250 × 2500 mm"],
              ["quantity", "Quantity", "40 sheets"],
            ] as const
          ).map(([key, label, placeholder]) => (
            <div key={key}>
              <label htmlFor={`q-${key}`} className={labelCls}>
                {label}
              </label>
              <input
                id={`q-${key}`}
                name={key}
                className={`${field} mt-2`}
                value={form[key]}
                onChange={(e) => set(key)(e.target.value)}
                placeholder={placeholder}
              />
            </div>
          ))}
        </div>

        <div className="mt-5">
          <label htmlFor="q-details" className={labelCls}>
            Requirement
          </label>
          <textarea
            id="q-details"
            name="details"
            rows={4}
            className={`${field} mt-2 resize-y`}
            value={form.details}
            onChange={(e) => set("details")(e.target.value)}
            placeholder="Hole pattern, open area, finish, application, delivery location…"
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 border-t border-border pt-7 sm:flex-row">
        {/* The real submit: posts to the server, which emails the plant. */}
        <button
          type="submit"
          disabled={!ready || pending}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending ? "Sending…" : "Send enquiry"}
        </button>
        <ButtonLink
          href={ready ? whatsappUrl(message) : "#"}
          external={ready}
          variant="secondary"
          className={`flex-1 ${ready ? "" : "pointer-events-none opacity-50"}`}
          aria-disabled={!ready}
          onClick={() =>
            ready && track("quote_whatsapp", { from: "quote-form" })
          }
        >
          <WhatsAppIcon className="h-4 w-4" />
          Send on WhatsApp
        </ButtonLink>
      </div>

      {state.status === "error" && (
        <p
          className="mt-4 rounded-md border border-fail/40 bg-fail/10 px-4 py-3 text-xs text-white"
          role="alert"
        >
          {state.message}
        </p>
      )}

      {/* Sending is not configured yet — rather than fail, hand the visitor
          the mail client as before, so no enquiry is lost in the meantime. */}
      {unconfigured && (
        <p
          className="mt-4 rounded-md border border-warn/40 bg-warn/10 px-4 py-3 text-xs leading-relaxed text-white"
          role="alert"
        >
          Direct sending is not switched on yet.{" "}
          <a
            className="underline underline-offset-2"
            href={`mailto:${contact.email}?subject=${encodeURIComponent("Enquiry — Jai Shree Industries")}&body=${encodeURIComponent(message)}`}
          >
            Open this in your mail app
          </a>{" "}
          or send it on WhatsApp — both reach the same desk.
        </p>
      )}

      {!ready && (
        <p className="mt-4 text-xs text-muted" aria-live="polite">
          Name and phone are needed before sending.
        </p>
      )}

      <p className="mt-4 text-xs leading-relaxed text-muted">
        Drawings: attach the DXF, DWG or PDF on WhatsApp, or reply to our email
        with it once we are in touch.
      </p>
    </form>
  );
}
