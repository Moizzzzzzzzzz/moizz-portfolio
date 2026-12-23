import styles from "./Pattern.module.css";

type Props = {
  network?: "hero" | "agencies" | "contact" | "case-study";
  /** Which edge the dotted grid is strongest at. */
  dots?: "top" | "bottom";
};

/** The quiet dotted grid and "agent network" lines behind dark sections. */
export function Pattern({ network, dots }: Props) {
  return (
    <div aria-hidden="true" className={styles.pattern}>
      {dots && <div className={`${styles.dots} ${styles[dots]}`} />}
      {network && <div className={`${styles.network} ${styles[network]}`} />}
    </div>
  );
}
