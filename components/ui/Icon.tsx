import type { ReactNode } from "react";

const paths = {
  chat: <path d="M4 5h16v11H10l-4.5 4V16H4z" />,
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="1.5" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  flag: <path d="M6 21V4h11l-2.5 4L17 12H6" />,
  shield: (
    <>
      <path d="M12 3.5l7 2.5v5.5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6z" />
      <path d="M9 12l2.2 2.2L15.2 10" />
    </>
  ),
  document: (
    <>
      <path d="M6 3.5h8l4 4v13H6z" />
      <path d="M9 11h6M9 15h6" />
    </>
  ),
  voice: <path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 10.5v3" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof paths;

type Props = { name: IconName; size?: number; strokeWidth?: number; className?: string };

/** Decorative icon. It is hidden from screen readers, so label the control around it. */
export function Icon({ name, size = 20, strokeWidth = 1.75, className }: Props) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flex: "none" }}
    >
      {paths[name]}
    </svg>
  );
}
