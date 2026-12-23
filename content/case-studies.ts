type Picture = { src: string; alt: string };
type FlowBox = { title: string; text?: string; highlight?: boolean };

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  facts: { label: string; value: string }[];
  /** Main picture, 2:1. */
  cover: Picture;
  problem: string;
  built: string;
  /** Columns from left to right. Boxes in one column run side by side. */
  flow: FlowBox[][];
  /** Optional numbered-by-order list under the diagram. */
  detail?: { title: string; steps: { title: string; text: string }[] };
  /** Product screens, 16:10. */
  screens: (Picture & { caption: string })[];
  results: { title: string; text: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "autoanalyst",
    title: "AutoAnalyst",
    summary: "Upload a CSV and get a full analysis.",
    facts: [
      { label: "Type", value: "Own AI product, agents" },
      { label: "Timeline", value: "4 weeks" },
      { label: "My role", value: "Design, build and deployment" },
      { label: "Built with", value: "LangGraph, FastAPI, Docker, CI/CD" },
    ],
    cover: { src: "/images/work/autoanalyst-report.webp", alt: "AutoAnalyst report with charts, correlation grid and key findings" },
    problem:
      "Every new CSV brings the same manual work: check the columns, explore the data, run the statistics, then try a model. It takes time and data skills, and many small teams have no analyst to do it.",
    built:
      "A LangGraph state machine with an orchestrator and three specialist agents: EDA, statistics and ML. You upload a CSV, the agents do their part, and you get one full analysis back.",
    flow: [
      [{ title: "CSV upload", text: "The data you want to understand" }],
      [{ title: "Orchestrator", text: "Plans the analysis and runs each agent", highlight: true }],
      [{ title: "EDA agent", text: "Exploratory data analysis" }, { title: "Statistics agent" }, { title: "ML agent" }],
      [{ title: "Full analysis", text: "One result for the whole file" }],
    ],
    detail: {
      title: "When a step fails",
      steps: [
        { title: "Retry", text: "Run the failed step again." },
        { title: "Fallback", text: "If it still fails, use the backup path." },
        { title: "Skip and log", text: "If that fails too, leave the step out, record it and carry on." },
      ],
    },
    screens: [
      {
        src: "/images/work/autoanalyst-progress.webp",
        alt: "Agent progress while an analysis runs",
        caption: "Each agent reports its progress while the analysis runs.",
      },
      {
        src: "/images/work/autoanalyst-failure-log.webp",
        alt: "Failure log showing retry, fallback, and skip and log",
        caption: "A failed step is retried, sent to the fallback, then skipped and logged.",
      },
    ],
    results: [
      { title: "One upload, one report", text: "Data exploration, statistics and ML come back together from a single CSV." },
      {
        title: "Failures are handled",
        text: "A failed step is retried, sent to a fallback, or skipped and logged, so the rest of the analysis can finish.",
      },
      { title: "Shipped in 4 weeks", text: "Designed, built and deployed with FastAPI, Docker and CI/CD." },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((study) => study.slug === slug);

/** The next case study in the list, or undefined while there is only one. */
export function getNextCaseStudy(slug: string) {
  if (caseStudies.length < 2) return undefined;
  const index = caseStudies.findIndex((study) => study.slug === slug);
  return caseStudies[(index + 1) % caseStudies.length];
}
