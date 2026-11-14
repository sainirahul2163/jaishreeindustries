/**
 * The Jai Shree flame — the group mark, used as this site's logo and favicon.
 *
 * Taken verbatim from the group's own icon artwork; the two path strings are
 * copied, never retyped. Everything that draws the mark reads from here: the
 * header logo, the printed letterhead, the Apple touch icon, the OG card, and
 * `pnpm icons`, which regenerates app/icon.svg and app/favicon.ico from these
 * same paths. Change the artwork here and run `pnpm icons`.
 *
 * `box` is the artwork's real bounding box, measured by flattening the curves
 * rather than taken from the group's wrapper transform — that transform centres
 * on 306.35 x, where the art actually centres on 305.61, so using it leaves the
 * flame a fraction off-centre in the frame. Using the box as the viewBox makes
 * centring exact and removes the nested transforms entirely.
 */
export const MARK = {
  /** Measured bounding box of the two paths. */
  box: { x: 222.93, y: 230.66, w: 165.37, h: 266.85 },
  /** The pale sweep — the steel side of the flame. */
  light:
    "M357.7466,384.4689C343.1582,346.3424 304.2567,335.5518 295.4057,298.7282C291.5228,282.5733 292.5256,261.2005 305.4142,230.6578C302.8471,257.8175 305.4242,278.1160 311.5491,292.7072C328.4517,332.9739 368.8546,335.5955 383.4852,381.3059C392.0855,408.1740 388.1259,428.0155 379.9317,445.8034C366.1227,475.7823 337.0821,495.1367 312.5311,497.5069C358.0460,477.1103 374.9773,429.4989 357.7466,384.4689Z",
  /** The flame itself. Drawn in the site brand orange, see note below. */
  flame:
    "M273.5422,327.3368C265.5392,335.7731 256.7183,339.7133 247.1783,339.6954C263.0072,325.4115 274.7032,309.3562 282.1933,291.4988C293.7848,334.0010 313.1335,339.5414 330.8011,361.9393C349.0718,385.1007 357.6700,408.8473 353.0457,435.2642C346.9695,469.9755 322.5718,489.3800 282.1933,490.8756C248.0973,492.1384 227.4199,473.5669 223.2863,438.5597C220.5809,415.6469 233.1644,391.6037 256.8988,371.5381C238.1317,403.8613 235.2810,428.7898 241.2010,445.8063C253.3905,480.8414 302.5470,479.6015 321.7904,453.3035C330.3011,441.6734 334.0164,426.5930 331.2130,410.2591C325.7678,378.5418 290.1074,358.8414 273.5422,327.3368Z",
} as const;

/** viewBox string that frames the artwork exactly. */
export const MARK_VIEWBOX = `${MARK.box.x} ${MARK.box.y} ${MARK.box.w} ${MARK.box.h}`;

/** Height-to-width ratio, for sizing a box around the mark. */
export const MARK_RATIO = MARK.box.w / MARK.box.h;

/**
 * The group artwork fills the flame with #E84512. The site brand token is
 * #e8521a — a hair different, and indistinguishable on its own, but on the
 * header the mark sits a few pixels from the word INDUSTRIES set in --brand,
 * and two near-identical oranges side by side read as a mistake rather than a
 * choice. So the mark takes the site token.
 */
export const MARK_BRAND = "#e8521a";
export const MARK_BG = "#0a0a0a";
