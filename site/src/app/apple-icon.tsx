import { ImageResponse } from "next/og";
import { MARK, MARK_BG, MARK_BRAND, MARK_VIEWBOX } from "@/lib/brand";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/**
 * iOS home-screen icon — the flame on the brand ground.
 *
 * iOS applies its own rounded mask, so this draws a square tile and lets the
 * system round it; drawing our own corners here would show a dark rim inside
 * the mask. The paths come from lib/brand, the same source as the header logo
 * and the favicon.
 */
export default function AppleIcon() {
  const markH = Math.round(size.height * 0.62);
  const markW = Math.round((MARK.box.w / MARK.box.h) * markH);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: MARK_BG,
        }}
      >
        <svg
          width={markW}
          height={markH}
          viewBox={MARK_VIEWBOX}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d={MARK.light} fill="#ffffff" fillRule="evenodd" />
          <path d={MARK.flame} fill={MARK_BRAND} fillRule="evenodd" />
        </svg>
      </div>
    ),
    size,
  );
}
