const whatsappNumber = "923109326590"; // international format, digits only

export const site = {
  name: "Abdul Moizz",
  role: "AI engineer and full-stack developer",
  url: "https://moizzz.dev",
  title: "Abdul Moizz | AI agents and custom software",
  description:
    "I build voice and WhatsApp agents, CRMs and AI-integrated apps, and keep them running after launch. White-label AI partner for software agencies.",
  location: "Islamabad, Pakistan",
  email: "abdulmoizzz2005@gmail.com",
  whatsapp: { display: "+92 310 9326590", number: whatsappNumber },
  linkedin: "https://www.linkedin.com/in/moizzdev/",
} as const;

export const emailHref = `mailto:${site.email}`;

/** WhatsApp chat link, with an optional first message already typed in. */
export function whatsappHref(message?: string) {
  const base = `https://wa.me/${whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "For agencies", href: "/#agencies" },
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;
