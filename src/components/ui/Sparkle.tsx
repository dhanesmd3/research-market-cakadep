/**
 * Kilau kuning 4 sudut (pixel art) di samping judul section 3.
 * Asetnya tidak ada di file dari client, jadi digambar sebagai SVG.
 */
const ROWS = [
  "....#....",
  "....#....",
  "...#o#...",
  "...#o#...",
  "..#ooo#..",
  "##oo@oo##",
  "..#ooo#..",
  "...#o#...",
  "...#o#...",
  "....#....",
  "....#....",
] as const;

const COLORS: Record<string, string> = {
  "#": "#f5b800",
  o: "#ffe500",
  "@": "#fffbd0",
};

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${ROWS[0].length} ${ROWS.length}`}
      shapeRendering="crispEdges"
      aria-hidden
      className={className}
    >
      {ROWS.flatMap((row, y) =>
        Array.from(row).map((c, x) =>
          c === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={COLORS[c]} />,
        ),
      )}
    </svg>
  );
}
