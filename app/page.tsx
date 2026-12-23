import { About } from "@/components/sections/About";
import { Agencies } from "@/components/sections/Agencies";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Method } from "@/components/sections/Method";
import { Production } from "@/components/sections/Production";
import { SampleCall } from "@/components/sections/SampleCall";
import { Services } from "@/components/sections/Services";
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
      <SampleCall />
      <Production />
      <Work />
      <Agencies />
      <Services />
      <Method />
      <About />
      <Faq />
      <Contact />
    </>
  );
}
