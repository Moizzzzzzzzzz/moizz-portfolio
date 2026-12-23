import { About } from "@/components/sections/About";
import { Agencies } from "@/components/sections/Agencies";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Production } from "@/components/sections/Production";
import { Services } from "@/components/sections/Services";
import { TechStack } from "@/components/sections/TechStack";
import { Work } from "@/components/sections/Work";
import { site } from "@/content/site";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: site.email,
  sameAs: [site.linkedin],
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Hero />
      <Services />
      <Agencies />
      <Production />
      <Work />
      <Process />
      <TechStack />
      <About />
      <Faq />
      <Contact />
    </>
  );
}
