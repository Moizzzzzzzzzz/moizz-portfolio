import { faq } from "@/content/home";
import styles from "./Faq.module.css";

export function Faq() {
  return (
    <section id="faq" className={`page ${styles.faq}`}>
      <h2 className="heading">Before you write</h2>
      <dl>
        {faq.map(({ question, answer }) => (
          <div key={question}>
            <dt className="heading">{question}</dt>
            <dd>{answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
