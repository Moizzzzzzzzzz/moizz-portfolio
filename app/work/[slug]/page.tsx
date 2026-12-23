import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyHero } from "@/components/case-study/CaseStudyHero";
import { CaseStudyBody } from "@/components/case-study/CaseStudyBody";
import { Contact } from "@/components/sections/Contact";
import { caseStudies, getCaseStudy, getNextCaseStudy } from "@/content/case-studies";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  const url = `/work/${study.slug}`;
  return {
    title: `${study.title} case study`,
    description: study.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: `${study.title} case study`, description: study.summary, images: ["/images/og.png"] },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();
  return (
    <>
      <CaseStudyHero study={study} />
      <CaseStudyBody study={study} next={getNextCaseStudy(study.slug)} />
      <Contact />
    </>
  );
}
