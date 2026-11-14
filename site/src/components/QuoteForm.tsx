"use client";

import { useState } from "react";
import { productsByFamily } from "@/lib/products";
import { contact, whatsappUrl } from "@/lib/site";
import { track } from "@/lib/track";
import { ButtonLink, WhatsAppIcon } from "./ui";

const field =
  "w-full rounded-md border border-border-strong bg-background px-3.5 py-2.5 text-sm text-white placeholder:text-muted focus:border-brand focus:outline-none";
const labelCls = "block text-xs uppercase tracking-wider text-muted";

export function QuoteForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    product: productsByFamily[0].products[0].name,
    material: "",
    thickness: "",
    size: "",
    quantity: "",
    details: "",
  });

  const set = (k: keyof typeof form) => (v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const line = (label: string, value: string) =>
    value.trim() ? `${label}: ${value.trim()}` : null;

  const message = [
    `*Enquiry — Jai Shree Industries*`,
    ``,
    line("Name", form.name),
    line("Company", form.company),
    line("Phone", form.phone),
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
    .join("\n");

  const ready = form.name.trim() !== "" && form.phone.trim() !== "";

  return (
    <div className="rounded-xl border border-border bg-surface p-7 md:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="q-name" className={labelCls}>
            Name <span className="text-brand">*</span>
          </label>
          <input
            id="q-name"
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
            type="tel"
            className={`${field} mt-2`}
            value={form.phone}
            onChange={(e) => set("phone")(e.target.value)}
            placeholder="+91 ..."
            autoComplete="tel"
          />
        </div>
        <div>
          <label htmlFor="q-product" className={labelCls}>
            Product
          </label>
          <select
            id="q-product"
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
            rows={4}
            className={`${field} mt-2 resize-y`}
            value={form.details}
            onChange={(e) => set("details")(e.target.value)}
            placeholder="Hole pattern, open area, finish, application, delivery location…"
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 border-t border-border pt-7 sm:flex-row">
        <ButtonLink
          href={ready ? whatsappUrl(message) : "#"}
          external={ready}
          className={`flex-1 ${ready ? "" : "pointer-events-none opacity-50"}`}
          aria-disabled={!ready}
          onClick={() =>
            ready && track("quote_form_sent", { via: "whatsapp", product: form.product })
          }
        >
          <WhatsAppIcon className="h-4 w-4" />
          Send on WhatsApp
        </ButtonLink>
        <ButtonLink
          href={`mailto:${contact.email}?subject=${encodeURIComponent("Enquiry — Jai Shree Industries")}&body=${encodeURIComponent(message)}`}
          external
          variant="secondary"
          className="flex-1"
          onClick={() =>
            track("quote_form_sent", { via: "email", product: form.product })
          }
        >
          Send by email
        </ButtonLink>
      </div>

      {!ready && (
        <p className="mt-4 text-xs text-muted" aria-live="polite">
          Name and phone are needed before sending.
        </p>
      )}
      {/* The form hands off to WhatsApp or the mail client, and both carry
          attachments natively — so say that, rather than promising an upload
          field that would need a server this site deliberately does without. */}
      <p className="mt-4 text-xs leading-relaxed text-muted">
        Drawings: attach the DXF, DWG or PDF to the WhatsApp chat or the email
        this opens — both take files directly, and it reaches the same desk.
      </p>
    </div>
  );
}
