import Image from "next/image";
import Link from "next/link";
import { WhatsAppLink } from "@/components/ui/ContactLink";
import { getCaseStudy } from "@/content/case-studies";
import { clientProjects, featuredProduct, ownProducts, type Project } from "@/content/projects";
import styles from "./Work.module.css";

function ProjectLink({ slug, title }: Project) {
  return getCaseStudy(slug) ? (
    <Link href={`/work/${slug}`} className="link" aria-label={`Read the case study: ${title}`}>
      Read the case study
    </Link>
  ) : (
    <WhatsAppLink
      className="link"
      message={`Hi Abdul, I'd like to know more about this project: ${title}`}
      label={`Ask about this project on WhatsApp: ${title}`}
    >
      Ask about this project
    </WhatsAppLink>
  );
}

function ProjectRow({ project, open }: { project: Project; open?: boolean }) {
  const { title, meta, outcome, tags, image } = project;
  return (
    <details className={styles.row} open={open}>
      <summary>
        <h4>{title}</h4>
        <span className={styles.sign} aria-hidden="true" />
      </summary>
      <div className={styles.body}>
        <div className={styles.text}>
          <p>{outcome}</p>
          <p className="muted">
            {tags.join(", ")}
            {meta && `. ${meta}`}
          </p>
          <ProjectLink {...project} />
        </div>
        <figure>
          <Image src={image.src} alt={image.alt} width={1600} height={900} sizes="(max-width: 960px) 100vw, 60vw" />
          <figcaption>Interface design with sample data</figcaption>
        </figure>
      </div>
    </details>
  );
}

export function Work() {
  return (
    <section id="work" className="section">
      <div className="page">
        <h2 className="title">Selected work</h2>
        <figure className={styles.featured}>
          <Image
            src={featuredProduct.image.src}
            alt={featuredProduct.image.alt}
            width={2240}
            height={1260}
            sizes="(max-width: 1720px) 100vw, 1640px"
          />
          <figcaption>
            <h3 className={styles.featuredTitle}>{featuredProduct.title}</h3>
            <div className={styles.text}>
              <p>{featuredProduct.outcome}</p>
              <p className="muted">
                {featuredProduct.tags.join(", ")}. {featuredProduct.meta}
              </p>
            </div>
            <div>
              <p className="muted">The app itself, shown with sample documents.</p>
              <ProjectLink {...featuredProduct} />
            </div>
          </figcaption>
        </figure>

        <h3 className={`heading ${styles.group}`}>For clients</h3>
        {clientProjects.map((project, index) => (
          <ProjectRow key={project.slug} project={project} open={index === 0} />
        ))}
        <h3 className={`heading ${styles.group}`}>My own AI products</h3>
        {ownProducts.map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
