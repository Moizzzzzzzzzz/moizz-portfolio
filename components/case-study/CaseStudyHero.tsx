import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Pattern } from "@/components/ui/Pattern";
import type { CaseStudy } from "@/content/case-studies";
import styles from "./CaseStudyHero.module.css";

export function CaseStudyHero({ study }: { study: CaseStudy }) {
  return (
    <>
      <section className={styles.hero}>
        <Pattern network="case-study" dots="top" />
        <div className={styles.inner}>
          <Link href="/#work" className={styles.back}>
            <Icon name="arrow" size={18} />
            All work
          </Link>
          <h1>{study.title}</h1>
          <p className={styles.summary}>{study.summary}</p>
          <dl className={styles.facts}>
            {study.facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <div className={styles.cover}>
        <Image
          src={study.cover.src}
          alt={study.cover.alt}
          width={2480}
          height={1240}
          preload
          sizes="(max-width: 1400px) 100vw, 1240px"
        />
      </div>
    </>
  );
}
