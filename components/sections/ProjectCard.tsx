import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { TagList } from "@/components/ui/Tag";
import { getCaseStudy } from "@/content/case-studies";
import type { Project } from "@/content/projects";
import { whatsappHref } from "@/content/site";
import styles from "./ProjectCard.module.css";

export function ProjectCard({ project, size = "half" }: { project: Project; size?: "half" | "third" }) {
  const { slug, title, meta, outcome, tags, image } = project;
  return (
    <article className={`${styles.card} ${styles[size]}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={1600}
        height={900}
        sizes={size === "half" ? "(max-width: 720px) 306px, 610px" : "(max-width: 720px) 306px, 400px"}
        className={styles.image}
      />
      <div className={styles.body}>
        {meta && <p className={styles.meta}>{meta}</p>}
        <h3>{title}</h3>
        <p className={styles.outcome}>{outcome}</p>
        <TagList items={tags} />
        {getCaseStudy(slug) ? (
          <Link href={`/work/${slug}`} className={styles.link} aria-label={`View case study: ${title}`}>
            View case study
            <Icon name="arrow" size={18} />
          </Link>
        ) : (
          <a
            href={whatsappHref(`Hi Abdul, I'd like to know more about this project: ${title}`)}
            className={styles.link}
            aria-label={`Ask about this project: ${title}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ask about this project
            <Icon name="chat" size={18} />
          </a>
        )}
      </div>
    </article>
  );
}
