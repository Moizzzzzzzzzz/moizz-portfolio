import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Pattern } from "@/components/ui/Pattern";
import { figures, hero } from "@/content/home";
import { site } from "@/content/site";
import { SampleCall } from "./SampleCall";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <Pattern network="hero" dots="top" />
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h1>{hero.headline}</h1>
          <p className={styles.intro}>{hero.intro}</p>
          <p className={styles.proof}>
            <span aria-hidden="true" className={styles.dot} />
            {hero.proof}
          </p>
          <div className={styles.buttons}>
            <Button href="/#contact">Start a project</Button>
            <Button href="/#agencies" variant="outline">
              For agencies
            </Button>
          </div>
          <ul className={styles.chips}>
            {hero.chips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        </div>
        <div className={styles.visual}>
          <div className={styles.photo}>
            <Image
              src="/images/abdul-moizz.webp"
              alt={site.name}
              fill
              preload
              sizes="(max-width: 720px) 100vw, 440px"
            />
          </div>
          <SampleCall />
        </div>
      </div>
      <dl className={styles.figures}>
        {figures.map(({ value, label }) => (
          <div key={value}>
            <dt>{label}</dt>
            <dd className={value.length > 2 ? styles.words : undefined}>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
