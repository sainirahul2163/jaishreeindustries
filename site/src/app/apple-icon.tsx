import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon — the perforation cell on the brand background. */
export default function AppleIcon() {
  const BRAND = "#e8521a";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
        }}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            width: 116,
            height: 116,
            borderRadius: 22,
            border: `7px solid ${BRAND}`,
          }}
        >
          {[
            [26, 26],
            [76, 26],
            [51, 51],
            [26, 76],
            [76, 76],
          ].map(([x, y], i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x - 11,
                top: y - 11,
                width: 22,
                height: 22,
                borderRadius: 11,
                background: BRAND,
              }}
            />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
