import type { CSSProperties } from "react";

/**
 * Custom property CSS untuk prop `style`, mis. cssVars({ "--delay": "0.2s" }).
 * Dipakai animasi muncul saat di-scroll (.reveal-* di globals.css).
 */
export function cssVars(vars: Record<`--${string}`, string | number>): CSSProperties {
  return vars as CSSProperties;
}
