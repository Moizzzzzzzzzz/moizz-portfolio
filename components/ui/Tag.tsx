import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import styles from "./Tag.module.css";

export function Tag({ children, icon }: { children: ReactNode; icon?: IconName }) {
  return (
    <li className={`${styles.tag} ${icon ? styles.compact : ""}`}>
      {icon && <Icon name={icon} size={14} />}
      {children}
    </li>
  );
}

export function TagList({ items }: { items: string[] }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <Tag key={item}>{item}</Tag>
      ))}
    </ul>
  );
}
