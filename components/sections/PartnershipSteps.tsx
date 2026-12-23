import { agencies, type StepOwner } from "@/content/home";
import styles from "./PartnershipSteps.module.css";

/** Height of each lane. The agency works in front of the client, I work behind the scenes. */
const laneY: Record<StepOwner, number> = { agency: 96, both: 138, me: 180 };

export function PartnershipSteps() {
  const { steps } = agencies;
  const width = 100 / steps.length;
  const points = steps.map(({ owner }, index) => `${index * width * 10},${laneY[owner]}`).join(" ");

  return (
    <div className={styles.lanes}>
      <div aria-hidden="true" className={styles.drawing}>
        <span className={styles.lane} style={{ top: laneY.agency }} />
        <span className={styles.lane} style={{ top: laneY.me }} />
        <svg viewBox="0 0 1000 270" preserveAspectRatio="none">
          <polyline points={points} fill="none" stroke="#7D8DAA" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className={styles.front}>What your client sees</span>
        <span className={styles.behind}>Behind the scenes</span>
      </div>
      <ol className={styles.steps}>
        {steps.map(({ who, text, owner }, index) => (
          <li key={text} className={styles[owner]} style={{ left: `${index * width}%`, top: laneY[owner] - 8 }}>
            <span aria-hidden="true" className={styles.node} />
            <span className={styles.text}>
              <strong>{who}</strong> {text}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
