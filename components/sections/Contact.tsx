import { WhatsAppLink } from "@/components/ui/ContactLink";
import { contact } from "@/content/home";
import { emailHref, site } from "@/content/site";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section id="contact" className="field">
      <div className={`page ${styles.contact}`}>
        <h2 className={styles.heading}>{contact.headline}</h2>
        <p className="lead">{contact.text}</p>
        <WhatsAppLink className={styles.number} label={`Message me on WhatsApp: ${site.whatsapp.display}`}>
          {site.whatsapp.display}
        </WhatsAppLink>
        <a href={emailHref} className={styles.email}>
          {site.email}
        </a>
      </div>
    </section>
  );
}
