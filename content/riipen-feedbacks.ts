export type RiipenFeedback = {
  id: string;
  company: string;
  companyInitials: string;
  role: string;
  industry: string;
  period: string;
  rating: number;
  review: string;
  highlights: string[];
  stack: string[];
  verifiedUrl: string;
};

export const RIIPEN_PROFILE_URL =
  "https://app.riipen.com/users/1zEoGE9V/feedbacks/feedback_recipients";

export const RIIPEN_FEEDBACKS: RiipenFeedback[] = [
  {
    id: "ada-analytics",
    company: "Ada Analytics",
    companyInitials: "AA",
    role: "Front-End Software Developer",
    industry: "Fintech & Web3 Analytics",
    period: "Nov 2023 – Feb 2024",
    rating: 5,
    review:
      "Delivered interactive React and Redux analytics dashboard components for financial and blockchain data, achieving a 40% loading performance improvement through dynamic imports and static generation while contributing to A/B testing and CI/CD workflows.",
    highlights: [
      "40% faster dashboard load time",
      "REST API & blockchain data integration",
      "A/B testing & CI/CD pipeline contributions",
    ],
    stack: ["React", "Redux", "REST APIs", "CI/CD", "Web3 Analytics"],
    verifiedUrl: RIIPEN_PROFILE_URL,
  },
  {
    id: "skild-labs",
    company: "Skild Labs",
    companyInitials: "SL",
    role: "Software Developer",
    industry: "EdTech & AI Platform",
    period: "Oct 2023 – Nov 2023",
    rating: 5,
    review:
      "Built and refined AI-powered user interface components integrating ChatGPT functionality into the EdTech platform, applying prompt-engineering techniques to streamline learner and instructor workflows.",
    highlights: [
      "ChatGPT / OpenAI integration",
      "Prompt-engineering workflows",
      "Interactive EdTech UI components",
    ],
    stack: ["React", "TypeScript", "OpenAI / ChatGPT", "Prompt Engineering"],
    verifiedUrl: RIIPEN_PROFILE_URL,
  },
  {
    id: "eworx",
    company: "eWorx",
    companyInitials: "EW",
    role: "Full-Stack Software Developer",
    industry: "E-Commerce & Learning Management System (LMS)",
    period: "Feb 2022 – Jun 2022",
    rating: 5,
    review:
      "Modernized legacy WordPress functionality into responsive React interfaces and built full-stack e-commerce and LMS features with Node.js, MongoDB, and Stripe payment processing across student, instructor, and admin roles.",
    highlights: [
      "Multi-role LMS (Student, Instructor, Admin)",
      "Stripe checkout & payment integration",
      "API caching & query optimization",
    ],
    stack: ["React", "Node.js", "MongoDB", "Stripe API", "REST APIs"],
    verifiedUrl: RIIPEN_PROFILE_URL,
  },
  {
    id: "pashmotors",
    company: "Pashmotors",
    companyInitials: "PM",
    role: "QA Automation & Workflow Engineer",
    industry: "Automotive & OCR Workflows",
    period: "Nov 2023 – Feb 2024",
    rating: 5,
    review:
      "Validated VIN and Optical Character Recognition (OCR) data-processing workflows and built automated end-to-end test suites using Cypress, Mocha, and Chai to ensure production reliability.",
    highlights: [
      "Automated E2E testing with Cypress",
      "VIN & OCR workflow validation",
      "Structured Mocha & Chai test suites",
    ],
    stack: ["Cypress", "Mocha", "Chai", "OCR Validation", "E2E Testing"],
    verifiedUrl: RIIPEN_PROFILE_URL,
  },
];
