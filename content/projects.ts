export type Project = {
  slug: string;
  title: string;
  /** Small line above the title, such as the type and the duration. */
  meta?: string;
  outcome: string;
  tags: string[];
  /** File in /public/images/work, 16:9. */
  image: { src: string; alt: string };
};

/*
 * A project links to /work/<slug> once a case study with the same slug exists in
 * content/case-studies.ts. Until then it shows a WhatsApp link instead.
 */
export const clientProjects: Project[] = [
  {
    slug: "accounting-software",
    title: "Internal software for an accounting (CA) firm",
    outcome: "Daily task reminders, task assignment to team members, and client queries in one place.",
    tags: ["Custom software", "Internal tools", "Accounting"],
    image: { src: "/images/work/accounting-software.webp", alt: "Task board with team assignments, due times and client queries" },
  },
  {
    slug: "study-visa-lead-qualifier",
    title: "AI lead qualifier for study-visa consultants",
    outcome: "Qualifies incoming leads and hands them to a counselor.",
    tags: ["AI agent", "Lead qualification", "Study visa"],
    image: { src: "/images/work/study-visa-lead-qualifier.webp", alt: "Chat with a student beside the qualified lead profile and assigned counselor" },
  },
  {
    slug: "shopify-order-verification",
    title: "Voice + WhatsApp order verification for Shopify stores",
    outcome: "Confirms orders automatically before shipping.",
    tags: ["Voice", "WhatsApp", "Shopify"],
    image: { src: "/images/work/shopify-order-verification.webp", alt: "Order list with verification status beside a confirmation chat" },
  },
  {
    slug: "document-email-agents",
    title: "Document-intelligence and email-automation agents",
    outcome: "Agents that read documents and automate email work.",
    tags: ["AI agents", "Document AI", "Email automation"],
    image: { src: "/images/work/document-email-agents.webp", alt: "Invoice with extracted fields and a drafted email reply" },
  },
];

/** Shown large above the lists. The picture is the real app, not a design. */
export const featuredProduct: Project = {
  slug: "documind",
  title: "DocuMind",
  meta: "RAG, full-stack, 6 weeks",
  outcome: "Multi-document research assistant. Every answer cites the exact source file and page.",
  tags: ["FastAPI + React", "LangChain RAG", "FAISS", "Docker"],
  image: { src: "/images/work/documind-app.webp", alt: "DocuMind answering a question, with the source files, page numbers and match scores listed below" },
};

export const ownProducts: Project[] = [
  {
    slug: "autoanalyst",
    title: "AutoAnalyst",
    meta: "Agents, 4 weeks",
    outcome: "Upload a CSV and get a full analysis.",
    tags: ["LangGraph", "FastAPI", "Docker", "CI/CD"],
    image: { src: "/images/work/autoanalyst.webp", alt: "Sales analysis with a monthly chart, a correlation grid and agent status" },
  },
  {
    slug: "lexai",
    title: "LexAI",
    meta: "RAG + agents, 3 weeks",
    outcome:
      "Contract review agent. Flags risks by priority (critical, high, medium), cites the exact section and suggests revision language.",
    tags: ["RAG", "Agents", "Contract review"],
    image: { src: "/images/work/lexai.webp", alt: "Contract with a flagged clause, risk list and suggested revision" },
  },
  {
    slug: "aura-code",
    title: "Aura-Code",
    meta: "Autonomous coding agent",
    outcome: "Runs code in an isolated Docker sandbox, reads errors and fixes its own bugs.",
    tags: ["LangGraph", "FastMCP", "Groq (Llama 3.3 70B)"],
    image: { src: "/images/work/aura-code.webp", alt: "Agent steps, fixed code and sandbox test output" },
  },
  {
    slug: "autodev-studio",
    title: "AutoDev Studio",
    meta: "Multi-agent",
    outcome:
      "Multi-agent app builder. Agents write the frontend and backend in parallel, and you download the project as a ZIP.",
    tags: ["Multi-agent", "React/Next.js", "FastAPI"],
    image: { src: "/images/work/autodev-studio.webp", alt: "Agents writing page code beside a preview of the booking app" },
  },
];
