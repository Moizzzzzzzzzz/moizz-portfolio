export const hero = {
  headline: "AI agents and custom software that run your business every day.",
  intro:
    "I'm Abdul Moizz, an AI engineer and full-stack developer from Islamabad. I build voice and WhatsApp agents, CRMs and AI-integrated apps, and keep them running after launch.",
};

/** Text for public/audio/sample-call.mp3. The timing and waveform are in sample-call.json. */
export const sampleCall = {
  title: "Hear an agent book an appointment",
  note: "Sample call with synthetic voices, 13 seconds.",
  lines: [
    { who: "Caller", text: "Hi, can I book an appointment for Thursday?" },
    { who: "Agent", text: "Thursday has 11:30 or 4:00 free. Which works for you?", did: "Checked the calendar" },
    { who: "Caller", text: "4:00, please." },
    {
      who: "Agent",
      text: "Done. You're booked for Thursday at 4:00. I've sent a confirmation on WhatsApp.",
      did: "Saved the booking and sent the WhatsApp message",
    },
  ],
};

export const services: { title: string; text: string; example?: string }[] = [
  {
    title: "AI voice agents",
    text: "Answer calls 24/7, book appointments, qualify leads, and hand off to a human when needed.",
    example: "a receptionist agent that books appointments and confirms on WhatsApp.",
  },
  {
    title: "WhatsApp and chat agents",
    text: "Answer customer questions, chase follow-ups, confirm orders and collect information inside WhatsApp or on your website.",
  },
  {
    title: "CRM and custom software",
    text: "CRMs, internal tools and dashboards built around how your team actually works.",
    example: "task reminders, task assignment and client queries in one place for an accounting firm.",
  },
  {
    title: "AI-integrated apps",
    text: "Web apps (Next.js + FastAPI) with AI built in: assistants, smart search, document analysis, automated reports.",
  },
  {
    title: "Business and workflow automation",
    text: "Remove repetitive work like data entry, invoice processing, lead qualification, reminders and reporting.",
  },
  {
    title: "Document AI (RAG)",
    text: "Assistants that answer from your documents and show the exact source and page for every answer.",
  },
];

export const servicesNote =
  "Every system ships with monitoring, alerts and a handover, so it keeps working after launch.";

export type StepOwner = "agency" | "both" | "me";

export const agencies = {
  headline: "Your clients ask for AI. I build it under your brand.",
  text: "If you run a software or marketing agency, I can be your behind-the-scenes AI engineer. You keep the client and the brand. I scope, build, test and deliver the AI part, and stay on for support.",
  steps: [
    { who: "You", text: "bring the client need", owner: "agency" },
    { who: "We", text: "scope it together", owner: "both" },
    { who: "I", text: "build and test on real data", owner: "me" },
    { who: "You", text: "deliver under your brand", owner: "agency" },
    { who: "I", text: "support it after launch", owner: "me" },
  ] satisfies { who: string; text: string; owner: StepOwner }[],
  sell: [
    "Voice receptionists and appointment booking for clinics, real estate, salons and service businesses",
    "WhatsApp agents for support, follow-ups and order confirmation",
    'AI for online stores: voice or WhatsApp order confirmation, support agents that answer "where is my order?" questions',
    "CRMs and internal tools with AI built in",
    "Document assistants (RAG) for law firms, consultancies and education",
  ],
  terms: [
    "NDA and white-label: your brand, your client relationship",
    "Fixed-price projects with clear milestones, or a monthly retainer",
    "I never contact your clients directly",
    "Regular progress updates and documented handover",
  ],
};

export type Channel = "Voice" | "WhatsApp" | "Chat";

export const production: {
  intro: string;
  agents: { name: string; channels: Channel[]; text: string }[];
  more: string;
  did: string[];
  headline: string;
} = {
  headline: "7 agents in production. 200+ calls handled. 25+ appointments booked.",
  intro:
    "Since August 2026 I've been designing, building and running AI agents on contract for an EU company. They handle calls, sales, hiring and support every day.",
  agents: [
    { name: "Voice receptionist", channels: ["Voice"], text: "Answers inbound calls and books appointments without human help." },
    { name: "Sales agent", channels: ["Voice"], text: "Builds the full quotation while the call is still going." },
    { name: "HR agent", channels: ["Voice", "WhatsApp"], text: "Screens candidates, books interview meetings and helps with onboarding." },
    { name: "Support agent", channels: ["Chat", "WhatsApp"], text: "Answers students' and interns' questions about their internship and stay." },
  ],
  more: "3 more agents in production",
  did: [
    "Scoped each system with the team, planned milestones and delivered on time",
    "Built the agent workflows with LangGraph and FastAPI, with RAG for company knowledge",
    "Connected voice (Vapi) and WhatsApp (Meta Cloud API) to scheduling tools and the database (Supabase)",
    "Deployed with Docker and GitHub Actions, monitored and fixed issues in production",
  ],
};

export const processSteps = [
  { title: "Understand", text: "The problem, the users and the goal." },
  { title: "Plan", text: "Milestones and the simplest system that works." },
  { title: "Build and test", text: "On real data, with test calls and prompt regression tests." },
  { title: "Deploy and monitor", text: "Docker, CI/CD, logs, alerts and success-rate dashboards, then improve." },
];

export const stack = [
  { group: "AI and agents", items: ["LangGraph", "LangChain", "RAG", "Vapi", "ElevenLabs", "Agent evaluation"] },
  { group: "Backend", items: ["Python", "FastAPI", "Supabase (Postgres)"] },
  { group: "Frontend", items: ["Next.js", "React"] },
  { group: "Integrations", items: ["WhatsApp Cloud API", "Shopify", "Calendars and CRMs"] },
  { group: "Production", items: ["Docker", "GitHub Actions (CI/CD)"] },
  { group: "Monitoring and testing", items: ["LangSmith", "Langfuse", "Sentry", "pytest", "Playwright"] },
  { group: "Security", items: ["JWT auth", "Supabase Row Level Security", "Rate limiting", "Input validation", "Prompt-injection protection"] },
];

export const about = {
  lead: "I turn ideas into software that runs in production.",
  text: "I'm an AI engineer and full-stack developer from Islamabad, Pakistan, working with teams and clients worldwide. I care about the last 10% of a project: testing on real data, monitoring, and making sure the system still works months after launch.",
  timeline: [
    { label: "Aug 2026 – present", entries: [{ title: "AI Engineer (contract), EU company, remote", detail: "7 AI agents in production." }] },
    { label: "Apr 2025 – present", entries: [{ title: "AI Engineer and Project Lead, freelance", detail: "Scoping, architecture, build and deployment for clients." }] },
    { label: "Education", entries: [{ title: "BS Data Science, Virtual University of Pakistan", detail: "In progress" }] },
    {
      label: "Certifications",
      entries: [
        { title: "AI and Data Science, KP Skills Development Program (KPSDP)", detail: "Nov 2025" },
        { title: "Project Management Essentials", detail: "Oct 2026" },
      ],
    },
  ],
};

export const faq = [
  {
    question: "Do you work with agencies under NDA?",
    answer: "Yes. I work white-label under your brand, and I never contact your clients directly.",
  },
  {
    question: "How do you price projects?",
    answer:
      "Every project is a custom solution, so the price depends on what you need. We scope it together first, then I send you a clear quote.",
  },
  {
    question: "What happens after launch?",
    answer: "Every system ships with monitoring, alerts and a handover, and I can stay on for support.",
  },
];

export const contact = {
  headline: "Tell me what you want to build.",
  text: "Send me a WhatsApp message or an email with a few lines about your project or your client's.",
};
