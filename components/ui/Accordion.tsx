import type { ReactNode } from "react";
import { Icon } from "./Icon";
import styles from "./Accordion.module.css";

type Props = { title: string; children: ReactNode; defaultOpen?: boolean };

/** Native disclosure: it works without JavaScript and with a keyboard. */
export function Accordion({ title, children, defaultOpen = false }: Props) {
  return (
    <details className={styles.item} open={defaultOpen}>
      <summary className={styles.summary}>
        <span>{title}</span>
        <Icon name="plus" size={22} className={styles.icon} />
      </summary>
      <div className={styles.body}>{children}</div>
    </details>
  );
}
