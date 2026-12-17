/**
 * Horizontal scrolling strip of hollow display type, separated by diamonds.
 * The track holds the list twice so the -50% translate loops seamlessly.
 */
export function Marquee({
  items,
  reverse = false,
  duration = 45,
  highlight,
}: {
  items: string[];
  reverse?: boolean;
  duration?: number;
  /** One item to carry the brand colour, e.g. the top seller. Without it
      every third item is coloured, which lands on no item in particular. */
  highlight?: string;
}) {
  const doubled = [...items, ...items];

  return (
    <div
      className="marquee-mask relative flex overflow-hidden py-6"
      aria-hidden="true"
      style={{ ["--marquee-duration" as string]: `${duration}s` }}
    >
      <div
        className={`flex w-max shrink-0 items-center ${
          reverse ? "marquee-track-slow" : "marquee-track"
        }`}
      >
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center">
            <span
              className={`display whitespace-nowrap px-7 text-[clamp(2rem,6vw,4.25rem)] ${
                (highlight ? item === highlight : i % 3 === 1)
                  ? "marquee-text-brand"
                  : "marquee-text"
              }`}
            >
              {item}
            </span>
            <span className="text-base text-brand/70">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
