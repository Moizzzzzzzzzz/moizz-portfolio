import { Sentences } from "@/components/ui/Sentences";
import { WhatsAppLink } from "@/components/ui/ContactLink";
import { agencies } from "@/content/home";
import styles from "./Agencies.module.css";

export function Agencies() {
  return (
    <section id="agencies" className="field">
      <div className={`page ${styles.agencies}`}>
        <h2 className={`display ${styles.title}`}>
          <Sentences text={agencies.headline} />
        </h2>
        <p className={`lead ${styles.lead}`}>{agencies.text}</p>

        {/* The upper row is what the client sees, the lower row is what I do out of sight. */}
        <div className={styles.lanes}>
          <p className={styles.front}>Your client sees</p>
          <p className={styles.behind}>Behind the scenes</p>
          <ol>
            {agencies.steps.map(({ who, text, owner }, index) => (
              <li key={text} className={styles[owner]} style={{ gridColumn: index + 1 }}>
                {who} {text}
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.columns}>
          <div>
            <h3 className="heading">What agencies can sell with me</h3>
            <ul>
              {agencies.sell.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="heading">How we work together</h3>
            <ul>
              {agencies.terms.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <WhatsAppLink className={`button ${styles.button}`}>Talk about a partnership</WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
