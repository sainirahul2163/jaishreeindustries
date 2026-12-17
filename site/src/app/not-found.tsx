import Link from "next/link";
import { ArrowRight, ButtonLink, WhatsAppIcon } from "@/components/ui";
import { whatsappUrl } from "@/lib/site";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const routes = [
  { href: "/products", label: "Products" },
  { href: "/tools/pattern-designer", label: "Pattern designer" },
  { href: "/capabilities", label: "Sizes & limits" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70svh] items-center overflow-hidden">
      <div className="dot-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-7xl px-5 py-24 md:px-8 lg:px-12">
        <p className="eyebrow mb-5">Error 404</p>
        <h1 className="display text-[clamp(2.5rem,8vw,5.5rem)] text-white">
          <span className="block">This page</span>
          <span className="display-ghost block">does not</span>
          <span className="display-brand block">exist</span>
        </h1>
        <p className="mt-8 max-w-lg text-base leading-relaxed text-secondary">
          The link may be out of date, or the address mistyped. Everything we
          make is a click away below — or send us the drawing directly.
        </p>

        <ul className="mt-10 flex flex-wrap gap-2.5">
          {routes.map((r) => (
            <li key={r.href}>
              <Link
                href={r.href}
                className="inline-block rounded-full border border-border-strong bg-surface px-4 py-2 text-sm text-secondary transition-colors hover:border-brand hover:text-white"
              >
                {r.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">
            Back to home
            <ArrowRight />
          </ButtonLink>
          <ButtonLink href={whatsappUrl()} external variant="secondary">
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
