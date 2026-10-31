import { ImageResponse } from "next/og";
import { credentials, site } from "@/lib/site";

export const alt =
  "Jai Shree Industries — architectural metal and filtration media, Bhayandar, Mumbai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Social preview card. Generated rather than a static file so the figures
 * stay in step with lib/site.ts.
 *
 * Satori (which backs ImageResponse) supports a subset of CSS — no CSS
 * variables, no background-clip:text, no gradients on text. Hence the
 * literal hex values below; they mirror the tokens in globals.css.
 */
/** A rotated square, because the ◆ glyph forces a font fetch Satori cannot make. */
function Diamond() {
  return (
    <div
      style={{
        display: "flex",
        width: 7,
        height: 7,
        background: "#e8521a",
        transform: "rotate(45deg)",
      }}
    />
  );
}

export default function OpengraphImage() {
  const BRAND = "#e8521a";
  const BG = "#0a0a0a";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: BG,
          // The product, as the texture
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #262626 1.6px, transparent 0)",
          backgroundSize: "34px 34px",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Mark + wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 10,
              border: `3px solid ${BRAND}`,
              position: "relative",
            }}
          >
            {[
              [12, 12],
              [34, 12],
              [23, 23],
              [12, 34],
              [34, 34],
            ].map(([x, y], i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: x - 5,
                  top: y - 5,
                  width: 10,
                  height: 10,
                  borderRadius: 5,
                  background: BRAND,
                }}
              />
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                gap: 9,
                fontSize: 27,
                fontWeight: 800,
                color: "#fff",
                letterSpacing: -0.4,
              }}
            >
              <span>JAI SHREE</span>
              <span style={{ color: BRAND }}>INDUSTRIES</span>
            </div>
            <div
              style={{
                fontSize: 14,
                color: "#8a8a8a",
                letterSpacing: 2.6,
                marginTop: 5,
              }}
            >
              ARCHITECTURAL METAL &amp; FILTRATION · MUMBAI
            </div>
          </div>
        </div>

        {/* Headline, in the site's three-tone rhythm */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 82,
              fontWeight: 900,
              color: "#fff",
              lineHeight: 1,
              letterSpacing: -3,
            }}
          >
            EVERY SHEET
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 900,
              color: "#3a3a3a",
              lineHeight: 1,
              letterSpacing: -3,
            }}
          >
            BUILT TO
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 900,
              color: BRAND,
              lineHeight: 1,
              letterSpacing: -3,
            }}
          >
            YOUR DRAWING
          </div>
        </div>

        {/* Credentials strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 22,
            fontSize: 19,
            color: "#a0a0a0",
            borderTop: "1px solid #2a2a2a",
            paddingTop: 26,
          }}
        >
          <span>Est. {site.established}</span>
          <Diamond />
          <span>{credentials.iso}</span>
          <Diamond />
          <span>Bhayandar, Mumbai</span>
          <Diamond />
          <span>Built to drawing</span>
        </div>
      </div>
    ),
    size,
  );
}
