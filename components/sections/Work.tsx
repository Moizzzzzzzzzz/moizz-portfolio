import { ProjectCard } from "./ProjectCard";
import { Section } from "@/components/ui/Section";
import { clientProjects, ownProducts } from "@/content/projects";
import styles from "./Work.module.css";

export function Work() {
  return (
    <Section id="work">
      <div className={styles.intro}>
        <h2>Selected work</h2>
        <p>Interface designs shown with sample data.</p>
      </div>
      <div className={styles.group}>
        <h3>Client work</h3>
        <div className={styles.cards}>
          {clientProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
      <div className={styles.group}>
        <h3>My own AI products</h3>
        <div className={styles.cards}>
          {ownProducts.map((project, index) => (
            <ProjectCard key={project.slug} project={project} size={index < 2 ? "half" : "third"} />
          ))}
        </div>
      </div>
    </Section>
  );
}
