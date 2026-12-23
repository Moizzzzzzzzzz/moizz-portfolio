"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { nav, site, whatsappHref } from "@/content/site";
import styles from "./Header.module.css";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className={styles.header} onKeyDown={(event) => event.key === "Escape" && close()}>
      <div className={styles.bar}>
        <Link href="/" className={styles.wordmark} onClick={close}>
          {site.name}
        </Link>
        <nav aria-label="Main" className={styles.links}>
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={styles.actions}>
          <Button href={whatsappHref()} size="small" icon="chat">
            WhatsApp me
          </Button>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Menu" className={styles.menu} hidden={!open}>
        {nav.map((item) => (
          <Link key={item.href} href={item.href} onClick={close}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
