import { Accordion } from "@/components/ui/Accordion";
import { Section } from "@/components/ui/Section";
import { faq } from "@/content/home";
import styles from "./Faq.module.css";

export function Faq() {
  return (
    <Section id="faq">
      <div className={styles.layout}>
        <h2>Common questions</h2>
        <div className={styles.list}>
          {faq.map(({ question, answer }, index) => (
            <Accordion key={question} title={question} defaultOpen={index === 0}>
              <p>{answer}</p>
            </Accordion>
          ))}
        </div>
      </div>
    </Section>
  );
}
