// Brand-spec'd S-mark pattern texture per smida-context brand guide.
// Marks are placed on a CSS grid so no two marks ever share a cell — guarantees
// non-overlap. Each mark is smaller than its cell (accounting for the
// bounding-box growth from rotation), so the visible shapes never collide.
// Sizes are in vw units to scale gracefully across viewports.
//
// Two variants:
// - "default" — 5×4 grid, 13 marks, for full-height (min-h-screen) heroes.
// - "compact" — 5×2 grid, 5 marks, for short heroes (e.g. careers). Fewer rows
//   prevents marks in a stubby container from stacking into each other once
//   the row height compresses below a mark's vw-sized box.

type Mark = {
  col: number;
  row: number;
  size: string;
  rotate: number;
  opacity: number;
};

type Variant = "default" | "compact";

const defaultMarks: Mark[] = [
  { col: 1, row: 1, size: "10vw", rotate: 12, opacity: 0.05 },
  { col: 2, row: 1, size: "7vw", rotate: -25, opacity: 0.035 },
  { col: 4, row: 1, size: "9vw", rotate: 48, opacity: 0.04 },
  { col: 5, row: 1, size: "6vw", rotate: 80, opacity: 0.035 },
  { col: 1, row: 2, size: "13vw", rotate: -40, opacity: 0.05 },
  { col: 3, row: 2, size: "8vw", rotate: 110, opacity: 0.035 },
  { col: 5, row: 2, size: "9vw", rotate: 200, opacity: 0.04 },
  { col: 2, row: 3, size: "7vw", rotate: 160, opacity: 0.035 },
  { col: 4, row: 3, size: "11vw", rotate: 22, opacity: 0.045 },
  { col: 1, row: 4, size: "8vw", rotate: -55, opacity: 0.04 },
  { col: 3, row: 4, size: "6vw", rotate: 75, opacity: 0.035 },
  { col: 4, row: 4, size: "9vw", rotate: -15, opacity: 0.04 },
  { col: 5, row: 4, size: "7vw", rotate: 135, opacity: 0.035 },
];

const compactMarks: Mark[] = [
  { col: 1, row: 1, size: "6vw", rotate: 12, opacity: 0.05 },
  { col: 3, row: 1, size: "5vw", rotate: -25, opacity: 0.035 },
  { col: 5, row: 1, size: "7vw", rotate: 48, opacity: 0.04 },
  { col: 2, row: 2, size: "5vw", rotate: 160, opacity: 0.035 },
  { col: 4, row: 2, size: "6vw", rotate: -15, opacity: 0.04 },
];

export default function HeroSmarks({ variant = "default" }: { variant?: Variant } = {}) {
  const marks = variant === "compact" ? compactMarks : defaultMarks;
  const rows = variant === "compact" ? "grid-rows-2" : "grid-rows-4";

  return (
    <div
      aria-hidden
      className={`absolute inset-0 grid grid-cols-5 ${rows} pointer-events-none select-none`}
    >
      {marks.map((m, i) => (
        <div
          key={i}
          className="flex items-center justify-center"
          style={{ gridColumnStart: m.col, gridRowStart: m.row }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/Smida_mark_light.png"
            alt=""
            style={{
              width: m.size,
              height: m.size,
              opacity: m.opacity,
              transform: `rotate(${m.rotate}deg)`,
            }}
          />
        </div>
      ))}
    </div>
  );
}
