import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import styles from "./Button.module.css";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  size?: "large" | "small";
  icon?: IconName;
  className?: string;
};

export function Button({ href, children, variant = "primary", size = "large", icon, className }: Props) {
  const classes = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(" ");
  const content = (
    <>
      {icon && <Icon name={icon} size={size === "small" ? 18 : 20} />}
      <span>{children}</span>
    </>
  );

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }
  const newTab = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={href} className={classes} {...newTab}>
      {content}
    </a>
  );
}
