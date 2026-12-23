import type { ReactNode } from "react";

const node = (cx: number, cy: number, r = 3.5) => <circle cx={cx} cy={cy} r={r} fill="var(--amber)" />;

const glyphs = {
  voice: (
    <>
      <path d="M5 19v6M12 13v18M19 7v30M26 14v16M33 18v8" />
      {node(39, 22)}
    </>
  ),
  chat: (
    <>
      <path d="M5 8h26v18H16l-6 6v-6H5z" />
      <path d="M12 15h12M12 20h7" />
      {node(36, 33)}
    </>
  ),
  crm: (
    <>
      <rect x="5" y="7" width="34" height="30" rx="2" />
      <path d="M5 16h34M17 16v21M22 23h12M22 30h7" />
      {node(11, 24, 2.5)}
    </>
  ),
  app: (
    <>
      <rect x="5" y="8" width="34" height="28" rx="2" />
      <path d="M5 15h34M12 29l7-7 5 4 8-6" />
      {node(32, 20, 3)}
    </>
  ),
  workflow: (
    <>
      <path d="M10 12h18a7 7 0 0 1 0 14H16a6 6 0 0 0 0 12h18" />
      <path d="M30 34l4 4-4 4" />
      {node(9, 12)}
    </>
  ),
  document: (
    <>
      <path d="M10 5h16l8 8v26H10z" />
      <path d="M16 17h12M16 23h7M16 31h8" />
      {node(29, 31)}
    </>
  ),
} satisfies Record<string, ReactNode>;

export type GlyphName = keyof typeof glyphs;

export function ServiceGlyph({ name }: { name: GlyphName }) {
  return (
    <svg
      aria-hidden="true"
      width={44}
      height={44}
      viewBox="0 0 44 44"
      fill="none"
      stroke="var(--ink)"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flex: "none" }}
    >
      {glyphs[name]}
    </svg>
  );
}
