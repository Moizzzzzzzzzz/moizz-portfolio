import { processSteps, stack } from "@/content/home";
import styles from "./Method.module.css";

export function Method() {
  return (
    <section id="process" className={styles.method}>
      <div className="page">
        <h2 className="title">How a project runs</h2>
        <ol className={styles.steps}>
          {processSteps.map(({ title, text }) => (
            <li key={title}>
              <h3 className="heading">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <div className={styles.stack}>
          <h3 className="heading">Tools I use</h3>
          <dl>
            {stack.map(({ group, items }) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
