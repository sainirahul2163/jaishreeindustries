import { MARK, MARK_BG, MARK_BRAND, MARK_VIEWBOX } from "@/lib/brand";

/**
 * The flame mark.
 *
 * Two forms, matching how the group uses it: bare on a dark surface (the site
 * header, the printed letterhead), and boxed in a rounded dark square for an
 * app icon, where the mark needs its own ground to sit on.
 *
 * `brand` is a colour rather than a token by default so the same component can
 * be used in print and inside ImageResponse, neither of which resolves CSS
 * custom properties — the header passes `var(--brand)` explicitly.
 */
export function BrandMark({
  /** Rendered height in px. Width follows the artwork's own ratio. */
  height = 32,
  brand = MARK_BRAND,
  light = "#ffffff",
  className = "",
  title,
}: {
  height?: number;
  brand?: string;
  light?: string;
  className?: string;
  title?: string;
}) {
  const width = (MARK.box.w / MARK.box.h) * height;
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      width={width}
      height={height}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      style={{ flexShrink: 0, overflow: "visible" }}
    >
      {title && <title>{title}</title>}
      <path d={MARK.light} fill={light} fillRule="evenodd" />
      <path d={MARK.flame} fill={brand} fillRule="evenodd" />
    </svg>
  );
}

/**
 * The mark on its own rounded-square ground — the app-icon form.
 *
 * The flame is inset to 66% of the tile height, which is the proportion the
 * group's own icon uses, and centred on the artwork's measured box rather than
 * on its wrapper transform.
 */
export function BrandMarkTile({
  size = 64,
  radius = size * 0.22,
  brand = MARK_BRAND,
  className = "",
  title,
}: {
  size?: number;
  radius?: number;
  brand?: string;
  className?: string;
  title?: string;
}) {
  const markH = size * 0.66;
  const markW = (MARK.box.w / MARK.box.h) * markH;
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      style={{ flexShrink: 0 }}
    >
      {title && <title>{title}</title>}
      <rect width={size} height={size} rx={radius} fill={MARK_BG} />
      <svg
        x={(size - markW) / 2}
        y={(size - markH) / 2}
        width={markW}
        height={markH}
        viewBox={MARK_VIEWBOX}
        overflow="visible"
      >
        <path d={MARK.light} fill="#ffffff" fillRule="evenodd" />
        <path d={MARK.flame} fill={brand} fillRule="evenodd" />
      </svg>
    </svg>
  );
}
