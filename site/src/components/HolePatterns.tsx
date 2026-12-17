/**
 * The standard perforation patterns from JaiShree Brochure-2022.pdf p.5,
 * drawn as SVG rather than photographed. Server component — no JS shipped.
 */

type PatternDef = {
  id: string;
  name: string;
  arrangement: string;
  /** Pattern tile size in user units */
  w: number;
  h: number;
  render: () => React.ReactNode;
};

/**
 * Patterns we hold a photograph of, shot on the plant's own sheet.
 *
 * A drawn tile shows the geometry exactly, which is what it is for, but it
 * cannot show that we make the thing. Where there is a photograph of our own
 * sheet it goes in the swatch instead, and the drawn tile stays as the
 * fallback for the patterns nobody has photographed yet.
 *
 * Served as a plain <img>, deliberately. The files are already cropped,
 * flat-fielded and written as 480px WebP at the size the swatch renders, so
 * next/image would re-encode them on every deployment for no gain and spend
 * image-optimisation quota the plan does not have much of.
 */
const PATTERN_PHOTOS = new Set([
  "round60",
  "straightRound",
  "round45",
  "hexStag",
  "ornamental",
  "endSlot",
  "sideSlot",
  "straightSquare",
]);

const HOLE = "var(--background)";

/** Round hole on a 60° staggered (triangular) pitch. */
function round60Tile(r: number, p: number) {
  const h = p * Math.sqrt(3);
  return [
    [0, 0],
    [p, 0],
    [0, h],
    [p, h],
    [p / 2, h / 2],
  ].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={HOLE} />);
}

export const holePatterns: PatternDef[] = [
  {
    id: "round60",
    name: "Standard round",
    arrangement: "60° staggered",
    w: 20,
    h: 20 * Math.sqrt(3),
    render: () => round60Tile(7, 20),
  },
  {
    id: "straightRound",
    name: "Straight line round",
    arrangement: "Rectangular pitch",
    w: 20,
    h: 20,
    render: () => (
      <>
        {[
          [0, 0],
          [20, 0],
          [0, 20],
          [20, 20],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={7} fill={HOLE} />
        ))}
      </>
    ),
  },
  {
    id: "round45",
    name: "Optional round",
    arrangement: "45° staggered",
    w: 20,
    h: 20,
    render: () => (
      <>
        {[
          [0, 0],
          [20, 0],
          [0, 20],
          [20, 20],
          [10, 10],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={6} fill={HOLE} />
        ))}
      </>
    ),
  },
  {
    id: "squareStag",
    name: "Square",
    arrangement: "Staggered",
    w: 20,
    h: 20,
    render: () => (
      <>
        {[
          [0, 0],
          [20, 0],
          [0, 20],
          [20, 20],
          [10, 10],
        ].map(([cx, cy], i) => (
          <rect
            key={i}
            x={cx - 5.5}
            y={cy - 5.5}
            width={11}
            height={11}
            rx={1}
            fill={HOLE}
          />
        ))}
      </>
    ),
  },
  {
    id: "straightSquare",
    name: "Straight line square",
    arrangement: "Rectangular pitch",
    w: 20,
    h: 20,
    render: () => (
      <>
        {[
          [0, 0],
          [20, 0],
          [0, 20],
          [20, 20],
        ].map(([cx, cy], i) => (
          <rect
            key={i}
            x={cx - 6}
            y={cy - 6}
            width={12}
            height={12}
            rx={1}
            fill={HOLE}
          />
        ))}
      </>
    ),
  },
  {
    id: "hexStag",
    name: "Hexagonal",
    arrangement: "60° staggered",
    w: 20,
    h: 20 * Math.sqrt(3),
    render: () => {
      const hex = (cx: number, cy: number, r: number) =>
        Array.from({ length: 6 }, (_, i) => {
          const a = (Math.PI / 180) * (60 * i - 30);
          return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
        }).join(" ");
      const h = 20 * Math.sqrt(3);
      return (
        <>
          {[
            [0, 0],
            [20, 0],
            [0, h],
            [20, h],
            [10, h / 2],
          ].map(([cx, cy], i) => (
            <polygon key={i} points={hex(cx, cy, 7.5)} fill={HOLE} />
          ))}
        </>
      );
    },
  },
  {
    id: "ornamental",
    name: "Ornamental",
    arrangement: "Decorative",
    w: 24,
    h: 24,
    render: () => {
      const petal = (cx: number, cy: number) => (
        <g>
          {[0, 90, 180, 270].map((deg) => (
            <ellipse
              key={deg}
              cx={cx}
              cy={cy - 5}
              rx={2.6}
              ry={5}
              fill={HOLE}
              transform={`rotate(${deg} ${cx} ${cy})`}
            />
          ))}
        </g>
      );
      return (
        <>
          {[
            [0, 0],
            [24, 0],
            [0, 24],
            [24, 24],
            [12, 12],
          ].map(([cx, cy], i) => (
            <g key={i}>{petal(cx, cy)}</g>
          ))}
        </>
      );
    },
  },
  {
    id: "sideSlot",
    name: "Side staggered slots",
    arrangement: "Staggered",
    w: 22,
    h: 16,
    render: () => (
      <>
        {[
          [0, 0],
          [22, 0],
          [0, 16],
          [22, 16],
          [11, 8],
        ].map(([cx, cy], i) => (
          <rect
            key={i}
            x={cx - 8}
            y={cy - 2.6}
            width={16}
            height={5.2}
            rx={2.6}
            fill={HOLE}
          />
        ))}
      </>
    ),
  },
  {
    id: "straightRect",
    name: "Straight line rectangular",
    arrangement: "Rectangular pitch",
    w: 22,
    h: 14,
    render: () => (
      <>
        {[
          [0, 0],
          [22, 0],
          [0, 14],
          [22, 14],
        ].map(([cx, cy], i) => (
          <rect
            key={i}
            x={cx - 8}
            y={cy - 2.5}
            width={16}
            height={5}
            rx={0.8}
            fill={HOLE}
          />
        ))}
      </>
    ),
  },
  {
    id: "endSlot",
    name: "End staggered slots",
    arrangement: "Staggered",
    w: 16,
    h: 22,
    render: () => (
      <>
        {[
          [0, 0],
          [16, 0],
          [0, 22],
          [16, 22],
          [8, 11],
        ].map(([cx, cy], i) => (
          <rect
            key={i}
            x={cx - 2.6}
            y={cy - 8}
            width={5.2}
            height={16}
            rx={2.6}
            fill={HOLE}
          />
        ))}
      </>
    ),
  },
];

function PatternSwatch({ pattern }: { pattern: PatternDef }) {
  const patternId = `hp-${pattern.id}`;
  const photo = PATTERN_PHOTOS.has(pattern.id);
  return (
    <figure className="overflow-hidden rounded-lg border border-border bg-surface">
      {photo ? (
        /* eslint-disable-next-line @next/next/no-img-element --
           The rule assumes an unoptimised source. These are already 480px
           WebP, cropped and flat-fielded to the exact size the swatch
           renders, so next/image would re-encode them on every deploy and
           bill image-optimisation transforms for an identical result. */
        <img
          src={`/patterns/${pattern.id}.webp`}
          alt={`${pattern.name} perforated sheet, ${pattern.arrangement}, made by Jai Shree Industries in Bhayandar`}
          width={480}
          height={480}
          loading="lazy"
          decoding="async"
          className="block aspect-square h-auto w-full object-cover"
        />
      ) : (
        <svg
          viewBox="0 0 120 120"
          className="block h-auto w-full"
          role="img"
          aria-label={`${pattern.name} perforation, ${pattern.arrangement}`}
        >
          <defs>
            <pattern
              id={patternId}
              width={pattern.w}
              height={pattern.h}
              patternUnits="userSpaceOnUse"
            >
              {pattern.render()}
            </pattern>
          </defs>
          <rect width="120" height="120" fill="#b8bdc2" />
          <rect width="120" height="120" fill={`url(#${patternId})`} />
        </svg>
      )}
      <figcaption className="border-t border-border px-3.5 py-3">
        <p className="text-xs font-medium text-white">{pattern.name}</p>
        <p className="mt-0.5 text-[11px] text-muted">{pattern.arrangement}</p>
      </figcaption>
    </figure>
  );
}

export function HolePatternGallery({
  only,
  className = "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5",
}: {
  only?: string[];
  /** Override the grid — a sector page shows three, not a full library. */
  className?: string;
}) {
  /* Keep the caller's order when they name the patterns: on a sector page
     the first one is the most typical, and sorting them back into library
     order would throw that away. */
  const list = only
    ? only
        .map((id) => holePatterns.find((p) => p.id === id))
        .filter((p): p is PatternDef => Boolean(p))
    : holePatterns;

  return (
    <ul className={className}>
      {list.map((p) => (
        <li key={p.id}>
          <PatternSwatch pattern={p} />
        </li>
      ))}
    </ul>
  );
}
