import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { about } from "@/content/home";
import { site } from "@/content/site";
import styles from "./About.module.css";

export function About() {
  return (
    <Section id="about" tone="soft">
      <div className={styles.layout}>
        <div className={styles.photo}>
          <Image src="/images/abdul-moizz.webp" alt={site.name} fill sizes="(max-width: 720px) 100vw, 470px" />
        </div>
        <div className={styles.copy}>
          <h2>About</h2>
          <p className={styles.lead}>{about.lead}</p>
          <p className={styles.text}>{about.text}</p>
          <dl className={styles.timeline}>
            {about.timeline.map(({ label, entries }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  {entries.map(({ title, detail }) => (
                    <div key={title}>
                      <p className={styles.title}>{title}</p>
                      <p className={styles.detail}>{detail}</p>
                    </div>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
