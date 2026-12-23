"use client";

import Link from "next/link";
import { useState } from "react";
import { WhatsAppLink } from "@/components/ui/ContactLink";
import { nav, site } from "@/content/site";
import styles from "./Header.module.css";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className={styles.header} onKeyDown={(event) => event.key === "Escape" && close()}>
      <div className={`page ${styles.bar}`}>
        <Link href="/" className={styles.name} onClick={close}>
          {site.name}
        </Link>
        <nav aria-label="Main" id="menu" className={`${styles.nav} ${open ? styles.open : ""}`}>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={close}>
              {item.label}
            </Link>
          ))}
        </nav>
        <WhatsAppLink className={styles.whatsapp}>WhatsApp me</WhatsAppLink>
        <button type="button" className={styles.toggle} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
