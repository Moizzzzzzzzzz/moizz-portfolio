import { services, servicesNote } from "@/content/home";
import styles from "./Services.module.css";

export function Services() {
  return (
    <section id="services" className="page section">
      <h2 className="title">What I build</h2>
      <div className={styles.list}>
        {services.map(({ title, text, example }) => (
          <div key={title}>
            <h3 className="heading">{title}</h3>
            <p>{text}</p>
            {example && <p className="muted">For example, {example}</p>}
          </div>
        ))}
      </div>
      <p className={`lead ${styles.note}`}>{servicesNote}</p>
    </section>
  );
}
