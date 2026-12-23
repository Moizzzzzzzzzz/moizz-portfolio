import { Button } from "@/components/ui/Button";
import { Pattern } from "@/components/ui/Pattern";
import { Section } from "@/components/ui/Section";
import { contact } from "@/content/home";
import { emailHref, site, whatsappHref } from "@/content/site";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <Section id="contact" tone="navy" spacing="large" background={<Pattern network="contact" dots="bottom" />}>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <h2>{contact.headline}</h2>
          <p>{contact.text}</p>
          <div className={styles.buttons}>
            <Button href={whatsappHref()} icon="chat">
              WhatsApp me
            </Button>
            <Button href={emailHref} variant="outline" icon="mail">
              Email me
            </Button>
          </div>
        </div>
        <dl className={styles.details}>
          <div>
            <dt>WhatsApp</dt>
            <dd>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                {site.whatsapp.display}
              </a>
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={emailHref}>{site.email}</a>
            </dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>
              <span>{site.location}</span>
            </dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
