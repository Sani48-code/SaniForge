/**
 * The SaaS products our founder built for GrowMinion. Each one gets its own page at
 * /products/[slug] so a search like "who built CraftMinion" lands on a page that answers it.
 */
import { AUTHOR_NAME } from "@/lib/site";

export type BuiltProduct = {
  slug: string;
  name: string;
  category: string;
  /** schema.org applicationCategory */
  appCategory: string;
  tagline: string;
  url: string;
  image: string;
  imageAlt: string;
  summary: string;
  problem: string;
  features: string[];
  stack: string[];
  accent: string;
  seoTitle: string;
  seoDescription: string;
};

export const BUILT_BY = `${AUTHOR_NAME}, founder of DeployHobe`;
export const BUILT_FOR = "GrowMinion";
export const GROWMINION_URL = "https://growminion.com/";

export const builtProducts: BuiltProduct[] = [
  {
    slug: "minionhr",
    name: "MinionHR",
    category: "HR and team operations",
    appCategory: "BusinessApplication",
    tagline: "One dashboard for people, attendance, leave, projects and performance.",
    url: "https://hr.growminion.ca/",
    image: "/images/projects/saas-hr.png",
    imageAlt: "MinionHR dashboard with employees, attendance, leave, recruitment, onboarding and performance modules",
    summary:
      "MinionHR is an all-in-one HR and team operations platform. It covers employees, attendance, leave, timesheets, projects, meetings, recruitment, onboarding, performance and OKRs in a single dashboard.",
    problem:
      "Growing teams end up with HR in one tool, time tracking in another and chat in a third. Paid suites charge per employee and still leave gaps in how the team actually works.",
    features: [
      "Attendance, leave and timesheets with a personal dashboard",
      "Daily plans, end-of-day reports, team dashboard and team feed",
      "Projects, meetings, chat and shared documents",
      "Recruitment, onboarding, performance reviews, goals and OKRs",
      "Role-based views for staff and managers",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express.js", "SQL", "REST API", "JWT", "Real-time", "Tailwind CSS"],
    accent: "#38BDF8",
    seoTitle: "MinionHR: HR & Team Management Platform, Built by DeployHobe",
    seoDescription:
      "MinionHR is an HR and team operations platform for attendance, leave, projects and performance. Built by Abdul Kaiyum Sani, founder of DeployHobe, for GrowMinion.",
  },
  {
    slug: "rankdominator",
    name: "RankDominator",
    category: "Local SEO rank tracking",
    appCategory: "BusinessApplication",
    tagline: "See where a business ranks block by block, not as one average number.",
    url: "https://local-seo.growminion.ca/",
    image: "/images/projects/saas-local-seo.png",
    imageAlt: "RankDominator local SEO command center with GeoGrid rank tracking and SERP results",
    summary:
      "RankDominator is a local SEO GeoGrid rank tracker. It scans Google results on a map grid so an agency can see exactly where a business ranks across its whole service area, then sends branded reports to clients.",
    problem:
      "A single average ranking hides the truth: a business can rank first near its office and vanish a few blocks away. Paid GeoGrid tools charge per scan, per location or per seat, which gets expensive for an agency with many clients.",
    features: [
      "GeoGrid scans on a configurable grid, for example 7 by 7 pins",
      "Business profiles with a movable scan center",
      "Keyword tracking with suggested keywords",
      "Scan history and ranking trends over time",
      "Multi-location dashboards and white-label client reports",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express.js", "SQL", "REST API", "Maps", "JWT", "Tailwind CSS"],
    accent: "#FBBF24",
    seoTitle: "RankDominator: Local SEO GeoGrid Rank Tracker, Built by DeployHobe",
    seoDescription:
      "RankDominator tracks local Google rankings block by block on a GeoGrid, with white-label reports. Built by Abdul Kaiyum Sani, founder of DeployHobe, for GrowMinion.",
  },
  {
    slug: "craftminion",
    name: "CraftMinion",
    category: "AI content for local SEO",
    appCategory: "BusinessApplication",
    tagline: "Research, write and publish local SEO pages to WordPress from one place.",
    url: "https://seo.growminion.ca/",
    image: "/images/projects/saas-content.png",
    imageAlt: "CraftMinion AI SEO content platform with content writer, meta optimizer and competitor research",
    summary:
      "CraftMinion is an AI content engine for local SEO. It analyzes competitors, writes location and service pages in a consistent brand voice and publishes them straight to WordPress, with a human review step before anything goes live.",
    problem:
      "Local SEO needs dozens of unique location and service pages. Writing them by hand is slow, and generic AI writing tools produce off-brand copy and charge by volume.",
    features: [
      "Competitor analysis that feeds each page brief",
      "Page generation from structured location and service data",
      "Prompt templates that enforce voice, structure and SEO rules",
      "Headings, internal links and schema added automatically",
      "One-click publishing to WordPress, or into a review queue",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express.js", "SQL", "REST API", "AI", "WordPress API", "Tailwind CSS"],
    accent: "#A78BFA",
    seoTitle: "CraftMinion: AI Local SEO Content Engine, Built by DeployHobe",
    seoDescription:
      "CraftMinion writes local SEO location and service pages and publishes them to WordPress. Built by Abdul Kaiyum Sani, founder of DeployHobe, for GrowMinion.",
  },
];

export function getBuiltProduct(slug: string) {
  return builtProducts.find((p) => p.slug === slug);
}

export function productFaqs(p: BuiltProduct) {
  return [
    {
      q: `Who built ${p.name}?`,
      a: `${p.name} was designed and built by ${AUTHOR_NAME}, founder of DeployHobe, while working as web and automation engineer on the ${BUILT_FOR} team. He built the interface, the backend and the database.`,
    },
    {
      q: `What is ${p.name}?`,
      a: p.summary,
    },
    {
      q: `Can DeployHobe build a tool like ${p.name} for my business?`,
      a: `Yes. DeployHobe builds custom SaaS products and internal tools. Book a free 30-minute call to talk through what your team needs.`,
    },
  ];
}
