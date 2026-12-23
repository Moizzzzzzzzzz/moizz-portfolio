import type { ReactNode } from "react";
import styles from "./Section.module.css";

type Props = {
  id: string;
  children: ReactNode;
  tone?: "white" | "soft" | "navy";
  spacing?: "large" | "medium" | "small";
  /** Decoration behind the content, such as <Pattern />. */
  background?: ReactNode;
};

export function Section({ id, children, tone = "white", spacing = "medium", background }: Props) {
  return (
    <section id={id} className={`${styles.section} ${styles[tone]} ${styles[spacing]}`}>
      {background}
      <div className={styles.inner}>{children}</div>
    </section>
  );
}
