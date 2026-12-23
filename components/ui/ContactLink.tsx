import type { ReactNode } from "react";
import { whatsappHref } from "@/content/site";

type Props = { children: ReactNode; className?: string; message?: string; label?: string };

/** Opens a WhatsApp chat in a new tab. */
export function WhatsAppLink({ children, className, message, label }: Props) {
  return (
    <a href={whatsappHref(message)} className={className} aria-label={label} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
