import Link from "next/link";
import { nav, site } from "@/content/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className="field">
      <div className={`page ${styles.footer}`}>
        <p>
          {site.name}, {site.role}. {site.location}.
        </p>
        <nav aria-label="Footer">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
