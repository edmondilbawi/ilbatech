import { getSitePath } from "@/config/site";

export const PORTFOLIO_BASE_PATH = "/work/personal-portfolio/demo";

export function getPortfolioPath(path = "") {
  const normalizedPath = path && !path.startsWith("/") ? `/${path}` : path;
  return getSitePath(`${PORTFOLIO_BASE_PATH}${normalizedPath}`);
}

export type ProjectCategory =
  | "Digital Strategy"
  | "Business Analysis"
  | "Research";

export type PortfolioProject = {
  slug: string;
  category: ProjectCategory;
  year: string;
  title: string;
  shortDescription: string;
  challenge: string;
  contribution: string;
  tools: string;
  takeaways: string[];
  deliverables: string;
  image: string;
  imageAlt: string;
};

export const PROJECTS: PortfolioProject[] = [
  {
    slug: "digital-customer-experience",
    category: "Digital Strategy",
    year: "2025",
    title: "Digital Customer Experience",
    shortDescription: "Simplifying the online customer journey.",
    challenge:
      "A complex navigation structure made it difficult for customers to access important information.",
    contribution:
      "User research, journey mapping and information architecture.",
    tools: "Figma · Miro",
    takeaways: [
      "Identified usability challenges.",
      "Developed a clearer information structure.",
      "Proposed responsive interfaces.",
    ],
    deliverables:
      "Responsive wireframes and a simplified navigation proposal.",
    image: "/images/portfolio/digital-customer-experience.jpg",
    imageAlt:
      "Laptop and financial documents arranged on a professional workspace",
  },
  {
    slug: "business-process-improvement",
    category: "Business Analysis",
    year: "2024",
    title: "Business Process Improvement",
    shortDescription: "Creating more efficient operational workflows.",
    challenge:
      "Disconnected internal processes created repetitive administrative work.",
    contribution:
      "Stakeholder interviews, workflow mapping and requirements analysis.",
    tools: "Excel · Miro",
    takeaways: [
      "Mapped existing business processes.",
      "Identified repetitive tasks.",
      "Proposed a connected workflow.",
    ],
    deliverables:
      "A centralized workflow proposal and requirements documentation.",
    image: "/images/portfolio/business-process-improvement.jpg",
    imageAlt:
      "Business planning documents, charts and a laptop on a desk",
  },
  {
    slug: "customer-insights-study",
    category: "Research",
    year: "2023",
    title: "Customer Insights Study",
    shortDescription: "Turning customer feedback into practical insights.",
    challenge:
      "A service team needed to better understand customer expectations.",
    contribution: "Interview planning, analysis and research synthesis.",
    tools: "Excel · Notion",
    takeaways: [
      "Developed a structured research approach.",
      "Organized customer feedback.",
      "Translated findings into recommendations.",
    ],
    deliverables:
      "Prioritized recommendations for improving the service experience.",
    image: "/images/portfolio/customer-insights-study.jpg",
    imageAlt:
      "Colorful sticky notes on a whiteboard during a planning workshop",
  },
];

export type PortfolioExperience = {
  dates: string;
  role: string;
  company: string;
  location: string;
  description: string;
  responsibilities: string[];
};

export const EXPERIENCES: PortfolioExperience[] = [
  {
    dates: "2024 — Present",
    role: "Digital Strategy Specialist",
    company: "Northline Studio",
    location: "Lebanon",
    description:
      "Translating business requirements into practical digital solutions and collaborating with design and development teams.",
    responsibilities: [
      "Digital solution planning.",
      "Stakeholder communication.",
      "Cross-functional collaboration.",
    ],
  },
  {
    dates: "2022 — 2024",
    role: "Business Analyst",
    company: "Meridian Consulting",
    location: "Lebanon",
    description:
      "Analyzing business processes, documenting requirements and identifying operational improvements.",
    responsibilities: [
      "Requirements analysis.",
      "Business process mapping.",
      "Workflow improvement.",
    ],
  },
  {
    dates: "2021 — 2022",
    role: "Project Assistant",
    company: "Forma Collective",
    location: "Lebanon",
    description: "Supporting project planning, research and documentation.",
    responsibilities: [
      "Project coordination.",
      "Research and documentation.",
      "Delivery support.",
    ],
  },
];

export const FULL_CV_TEXT = `Karim Haddad
Business & Digital Strategy Professional
Lebanon · karim@example.com

PROFESSIONAL PROFILE
Focused on business analysis, digital strategy, research and practical problem solving.

EXPERIENCE
2024 — Present
Digital Strategy Specialist · Northline Studio · Lebanon
Translating business requirements into practical digital solutions and collaborating with design and development teams.

2022 — 2024
Business Analyst · Meridian Consulting · Lebanon
Analyzing business processes, documenting requirements and identifying operational improvements.

2021 — 2022
Project Assistant · Forma Collective · Lebanon
Supporting project planning, research and documentation.

EDUCATION
Bachelor's in Business & Technology · 2018–2022
User Experience Design · 2023

SKILLS
Business analysis, digital strategy, process mapping, research and interface planning.

LANGUAGES
Arabic — Native. English — Fluent. French — Intermediate.`;

export const PORTRAIT = {
  src: "/images/portfolio/karim-haddad-portrait.jpg",
  alt: "Illustrative portrait of a bearded professional in a dark blazer",
} as const;
