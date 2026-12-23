import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { ServiceGlyph } from "@/components/ui/ServiceGlyph";
import { services, servicesNote } from "@/content/home";
import styles from "./Services.module.css";

export function Services() {
  return (
    <Section id="services">
      <h2>What I build</h2>
      <div className={styles.grid}>
        {services.map(({ title, text, example, glyph }) => (
          <article key={title} className={styles.card}>
            <ServiceGlyph name={glyph} />
            <div className={styles.text}>
              <h3>{title}</h3>
              <p>{text}</p>
              {example && (
                <p className={styles.example}>
                  <strong>Example:</strong> {example}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
      <p className={styles.note}>
        <Icon name="shield" size={24} />
        {servicesNote}
      </p>
    </Section>
  );
}
