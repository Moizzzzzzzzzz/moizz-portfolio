import Image from "next/image";
import { about } from "@/content/home";
import { site } from "@/content/site";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" className={`page section ${styles.about}`}>
      <div className={styles.photo}>
        <Image src="/images/abdul-moizz.webp" alt={site.name} width={347} height={430} sizes="(max-width: 960px) 80vw, 460px" />
      </div>
      <div className={styles.copy}>
        <h2 className="title">{about.lead}</h2>
        <p className="lead">{about.text}</p>
        <dl className={styles.timeline}>
          {about.timeline.map(({ label, entries }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                {entries.map(({ title, detail }) => (
                  <p key={title}>
                    <strong>{title}</strong>
                    <br />
                    {detail}
                  </p>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
