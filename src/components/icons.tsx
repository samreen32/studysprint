import type { CSSProperties } from "react";

const paths = {
  plus: "M12 5v14M5 12h14",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  back: "M19 12H5m6-6-6 6 6 6",
  check: "m5 12 4 4L19 6",
  close: "m6 6 12 12M6 18 18 6",
  cards: "M8 5h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 16V5a2 2 0 0 1 2-2h10M10 10h7m-7 4h4",
  turn: "M4 10a8 8 0 1 1 1 8M4 4v6h6",
};

export function Icon({ name, size = 20, style }: {
  name: keyof typeof paths; size?: number; style?: CSSProperties;
}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
    aria-hidden="true" style={style}><path d={paths[name]} /></svg>;
}
