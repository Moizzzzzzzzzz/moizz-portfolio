import { Accordion } from "@/components/ui/Accordion";
import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/Tag";
import { stack } from "@/content/home";
import styles from "./TechStack.module.css";

export function TechStack() {
  return (
    <Section id="stack">
      <div className={styles.layout}>
        <h2>Tech stack</h2>
        {/* A table-like list on wide screens, folded groups on phones. CSS shows one of them. */}
        <dl className={styles.table}>
          {stack.map(({ group, items }) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>
                <TagList items={items} />
              </dd>
            </div>
          ))}
        </dl>
        <div className={styles.folded}>
          {stack.map(({ group, items }, index) => (
            <Accordion key={group} title={group} defaultOpen={index === 0}>
              <TagList items={items} />
            </Accordion>
          ))}
        </div>
      </div>
    </Section>
  );
}
