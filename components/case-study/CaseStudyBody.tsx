import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { Icon } from "@/components/ui/Icon";
import { Pattern } from "@/components/ui/Pattern";
import { Section } from "@/components/ui/Section";
import type { CaseStudy } from "@/content/case-studies";
import styles from "./CaseStudyBody.module.css";

export function CaseStudyBody({ study, next }: { study: CaseStudy; next?: CaseStudy }) {
  return (
    <>
      <Section id="problem">
        <div className={styles.row}>
          <h2>The problem</h2>
          <p>{study.problem}</p>
        </div>
        <div className={styles.row}>
          <h2>What I built</h2>
          <p>{study.built}</p>
        </div>
      </Section>

      <Section id="how-it-works" tone="navy" background={<Pattern dots="top" />}>
        <h2>How it works</h2>
        <div className={styles.flow}>
          {study.flow.map((column, index) => (
            <Fragment key={column[0].title}>
              {index > 0 && <Icon name="arrow" size={26} className={styles.arrow} />}
              <div className={styles.column}>
                {column.map(({ title, text, highlight }) => (
                  <div key={title} className={`${styles.box} ${highlight ? styles.highlight : ""}`}>
                    <p className={styles.boxTitle}>{title}</p>
                    {text && <p className={styles.boxText}>{text}</p>}
                  </div>
                ))}
              </div>
            </Fragment>
          ))}
        </div>
        {study.detail && (
          <div>
            <h3 className={styles.detailTitle}>{study.detail.title}</h3>
            <ol className={styles.detail}>
              {study.detail.steps.map(({ title, text }) => (
                <li key={title}>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </Section>

      <Section id="screens">
        <div className={styles.intro}>
          <h2>Inside the product</h2>
          <p>Interface designs shown with sample data.</p>
        </div>
        <div className={styles.screens}>
          {study.screens.map(({ src, alt, caption }) => (
            <figure key={src}>
              <Image src={src} alt={alt} width={1600} height={1000} sizes="(max-width: 1040px) 100vw, 610px" />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section id="result" tone="soft">
        <h2>The result</h2>
        <div className={styles.results}>
          {study.results.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Section>

      {next && (
        <Section id="next" spacing="small">
          <Link href={`/work/${next.slug}`} className={styles.next}>
            <span>
              <span className={styles.nextLabel}>Next case study</span>
              <span className={styles.nextTitle}>{next.title}</span>
              <span className={styles.nextText}>{next.summary}</span>
            </span>
            <span className={styles.nextArrow}>
              <Icon name="arrow" size={26} />
            </span>
          </Link>
        </Section>
      )}
    </>
  );
}
