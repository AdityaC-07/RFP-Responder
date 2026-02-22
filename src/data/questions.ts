export type Question = {
  id: number;
  section: string;
  title: string;
  q: string;
  confidence: number;
  status: 'matched' | 'partial' | 'gap';
};

export const SAMPLE_QUESTIONS: Question[] = [
  { id: 1, section: "1", title: "Company Overview & Eligibility", q: "Please provide a brief overview of your company, including years in operation, headcount, and relevant certifications (ISO 27001, SOC 2, etc.).", confidence: 97, status: "matched" },
  { id: 2, section: "2", title: "Technical Approach", q: "Describe your proposed methodology for migrating our on-premise infrastructure (200+ servers) to a hybrid cloud environment with zero downtime.", confidence: 91, status: "matched" },
  { id: 3, section: "3", title: "Security & Compliance", q: "How does your solution ensure data security and regulatory compliance (GDPR, DPDP Act 2023)? Please detail your incident response SLA.", confidence: 88, status: "matched" },
  { id: 4, section: "4", title: "Team & Expertise", q: "List the key personnel who will be assigned to this project, their qualifications, and their specific roles.", confidence: 84, status: "matched" },
  { id: 5, section: "5", title: "Project Timeline", q: "Provide a detailed project timeline with milestones, deliverables, and dependencies for a 9-month engagement.", confidence: 76, status: "partial" },
  { id: 6, section: "6", title: "Pricing & Commercial Terms", q: "Submit a detailed cost breakdown including one-time, recurring, and optional add-on costs. Include payment terms and penalty clauses.", confidence: 62, status: "partial" },
  { id: 7, section: "7", title: "References & Case Studies", q: "Provide at least three references from comparable engagements in the last 36 months, including contact details and project outcomes.", confidence: 41, status: "gap" },
  { id: 8, section: "8", title: "Support & SLAs", q: "Define your post-implementation support model, including SLA tiers, escalation matrix, and dedicated support contacts.", confidence: 79, status: "matched" },
];

