import { ImageResponse } from "next/og";
import { productDetails, productSlugs } from "@/lib/products";
import { credentials, site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return productSlugs.map((slug) => ({ slug }));
}

export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return [
    { id: "card", size, contentType, alt: productDetails[slug]?.heading ?? site.name },
  ];
}

/**
 * Per-product social card, so a shared product link previews with the product
 * rather than the generic company card.
 *
 * Satori supports only a subset of CSS — no variables, no gradients on text —
 * hence the literal hex values, which mirror the tokens in globals.css.
 */
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = productDetails[slug];
  const BRAND = "#e8521a";
  const headline = (p?.heading ?? site.name).toUpperCase();
  const signature = p?.specs[0];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #262626 1.6px, transparent 0)",
          backgroundSize: "34px 34px",
          padding: "60px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 9,
            fontSize: 25,
            fontWeight: 800,
            color: "#fff",
            letterSpacing: -0.4,
          }}
        >
          <span>JAI SHREE</span>
          <span style={{ color: BRAND }}>INDUSTRIES</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 17,
              color: BRAND,
              letterSpacing: 3,
              marginBottom: 20,
            }}
          >
            MANUFACTURED IN BHAYANDAR, MUMBAI
          </div>
          <div
            style={{
              display: "flex",
              fontSize: headline.length > 34 ? 60 : 74,
              fontWeight: 900,
              color: "#fff",
              lineHeight: 1.04,
              letterSpacing: -2.4,
              maxWidth: 1000,
            }}
          >
            {headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 22,
            fontSize: 19,
            color: "#a0a0a0",
            borderTop: "1px solid #2a2a2a",
            paddingTop: 24,
          }}
        >
          <span>Est. {site.established}</span>
          <span style={{ color: "#2a2a2a" }}>|</span>
          <span>{credentials.iso}</span>
          {signature && (
            <>
              <span style={{ color: "#2a2a2a" }}>|</span>
              <span>
                {signature.label}: {signature.value}
              </span>
            </>
          )}
        </div>
      </div>
    ),
    size,
  );
}
