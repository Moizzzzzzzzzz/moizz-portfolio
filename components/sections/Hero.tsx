import Image from "next/image";
import Link from "next/link";
import { WhatsAppLink } from "@/components/ui/ContactLink";
import { hero } from "@/content/home";
import { site } from "@/content/site";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={`page ${styles.hero}`}>
      <h1 className="display">{hero.headline}</h1>
      <div className={styles.row}>
        <div className={styles.portrait}>
          <Image src="/images/abdul-moizz.webp" alt={site.name} width={347} height={430} sizes="200px" preload />
        </div>
        <p className="lead">{hero.intro}</p>
        <div className={styles.actions}>
          <WhatsAppLink className="button">Start a project</WhatsAppLink>
          <Link href="/#agencies" className="link">
            I run an agency
          </Link>
        </div>
      </div>
    </section>
  );
}
