import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/content/case-studies";
import styles from "./CaseStudyView.module.css";

export function CaseStudyView({ study, next }: { study: CaseStudy; next?: CaseStudy }) {
  return (
    <article>
      <header className={`page ${styles.header}`}>
        <Link href="/#work" className="link">
          All work
        </Link>
        <h1 className="display">{study.title}</h1>
        <p className="lead">{study.summary}</p>
      </header>

      <figure className="page">
        <Image src={study.cover.src} alt={study.cover.alt} width={2480} height={1240} preload sizes="(max-width: 1720px) 100vw, 1640px" className={styles.picture} />
        <figcaption>Interface design with sample data</figcaption>
      </figure>

      <div className={`page section ${styles.story}`}>
        <dl className={styles.facts}>
          {study.facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.text}>
          <h2 className="heading">The problem</h2>
          <p className={styles.large}>{study.problem}</p>
          <h2 className="heading">What I built</h2>
          <p className={styles.large}>{study.built}</p>
        </div>
      </div>

      <section className="field">
        <div className={`page ${styles.how}`}>
          <h2 className="title">How it works</h2>
          <ol className={styles.flow}>
            {study.flow.map((column) => (
              <li key={column[0].title}>
                {column.map(({ title, text, highlight }) => (
                  <div key={title} className={highlight ? styles.highlight : undefined}>
                    <h3>{title}</h3>
                    {text && <p>{text}</p>}
                  </div>
                ))}
              </li>
            ))}
          </ol>
          {study.detail && (
            <div className={styles.detail}>
              <h3 className="heading">{study.detail.title}</h3>
              <ol>
                {study.detail.steps.map(({ title, text }) => (
                  <li key={title}>
                    <h4>{title}</h4>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </section>

      <div className={`page section ${styles.screens}`}>
        {study.screens.map(({ src, alt, caption }) => (
          <figure key={src}>
            <Image src={src} alt={alt} width={1600} height={1000} sizes="(max-width: 960px) 100vw, 50vw" className={styles.picture} />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>

      <section className={`page ${styles.result}`}>
        <h2 className="title">The result</h2>
        <div>
          {study.results.map(({ title, text }) => (
            <div key={title}>
              <h3 className="heading">{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        {next && (
          <p className={styles.next}>
            <Link href={`/work/${next.slug}`} className="link">
              Next case study: {next.title}
            </Link>
          </p>
        )}
      </section>
    </article>
  );
}
