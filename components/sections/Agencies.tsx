import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Pattern } from "@/components/ui/Pattern";
import { Section } from "@/components/ui/Section";
import { agencies } from "@/content/home";
import { whatsappHref } from "@/content/site";
import { PartnershipSteps } from "./PartnershipSteps";
import styles from "./Agencies.module.css";

export function Agencies() {
  return (
    <Section id="agencies" tone="navy" spacing="large" background={<Pattern network="agencies" />}>
      <div className={styles.intro}>
        <h2>
          {agencies.headline.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h2>
        <p>{agencies.text}</p>
      </div>
      <div>
        <h3>How it works</h3>
        <PartnershipSteps />
      </div>
      <div className={styles.columns}>
        <div className={styles.sell}>
          <h3>What agencies can sell with me</h3>
          <ul>
            {agencies.sell.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className={styles.terms}>
          <h3>How we work together</h3>
          <ul>
            {agencies.terms.map(({ icon, text }) => (
              <li key={text}>
                <Icon name={icon} size={24} />
                {text}
              </li>
            ))}
          </ul>
          <Button href={whatsappHref()} icon="chat" className={styles.button}>
            Talk about a partnership
          </Button>
        </div>
      </div>
    </Section>
  );
}
