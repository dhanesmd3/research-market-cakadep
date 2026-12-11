import type { CSSProperties } from "react";
/**
 * Panah kuning pixel art di tombol NEXT.
 * Asetnya tidak ada di file dari client, jadi digambar sebagai SVG.
 */
const W = 23;
const H = 20;

function isFill(x: number, y: number) {
  const shaft = x >= 1 && x <= 12 && y >= 7 && y <= 12;
  const head = x >= 12 && x <= 20 && y >= x - 11 && y <= 30 - x;
  return shaft || head;
}

type Cell = { x: number; y: number; color: string };

const CELLS: Cell[] = (() => {
  const out: Cell[] = [];
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (isFill(x, y)) {
        out.push({ x, y, color: y >= 11 ? "#ffcc00" : "#ffea00" });
        continue;
      }
      let edge = false;
      for (let dy = -1; dy <= 1 && !edge; dy++) {
        for (let dx = -1; dx <= 1 && !edge; dx++) {
          if (isFill(x + dx, y + dy)) edge = true;
        }
      }
      if (edge) out.push({ x, y, color: "#1b1b1b" });
    }
  }
  return out;
})();

export function NextArrow({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} shapeRendering="crispEdges" aria-hidden className={className} style={style}>
      {CELLS.map((c) => (
        <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width={1} height={1} fill={c.color} />
      ))}
    </svg>
  );
}
