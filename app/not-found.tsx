import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <Section id="not-found" tone="navy">
      <h1 style={{ fontSize: "clamp(38px, 4.7vw, 60px)", lineHeight: 1.05 }}>This page doesn&apos;t exist.</h1>
      <div>
        <Button href="/">Back to the home page</Button>
      </div>
    </Section>
  );
}
