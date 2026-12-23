import { Section } from "@/components/ui/Section";
import { processSteps } from "@/content/home";
import styles from "./Process.module.css";

export function Process() {
  return (
    <Section id="process" tone="soft">
      <h2>How a project runs</h2>
      <ol className={styles.steps}>
        {processSteps.map(({ title, text }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
