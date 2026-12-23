import { Icon } from "@/components/ui/Icon";
import { sampleCall } from "@/content/home";
import styles from "./SampleCall.module.css";

const barHeights = [8, 14, 20, 11, 17, 7, 12];

export function SampleCall() {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span>Sample call</span>
        <span aria-hidden="true" className={styles.bars}>
          {barHeights.map((height, index) => (
            <span key={index} style={{ height, animationDelay: `${index * -0.17}s` }} />
          ))}
        </span>
      </div>
      <ol className={styles.lines}>
        {sampleCall.lines.map(({ who, text }) => (
          <li key={text} className={who === "Agent" ? styles.agent : undefined}>
            <span className={styles.who}>{who}</span>
            <span>{text}</span>
          </li>
        ))}
      </ol>
      <p className={styles.status}>
        <Icon name="check" size={16} strokeWidth={2.25} />
        {sampleCall.status}
      </p>
    </div>
  );
}
