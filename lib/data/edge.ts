/**
 * The "AI-era engineer" positioning, shared by every page.
 * Lines are written as two beats: a setup the reader already believes, then the turn.
 * Only verifiable facts go in `proof` and `credentials`.
 */

export const MAIN_TAGLINE = { setup: "AI writes code.", punch: "We engineer what it can't." };

export type EdgeLine = { setup: string; punch: string; note: string };

export const edgeLines = {
  home: {
    setup: "Anyone can prompt a website.",
    punch: "We engineer one that sells.",
    note: "AI gets you a draft in minutes. Turning that draft into something that ranks, loads fast and books calls is still engineering.",
  },
  about: {
    setup: "Trained in computer science.",
    punch: "Proven in production.",
    note: "A CSE degree for the fundamentals, three SaaS products live for the proof, and thousands of commits in between.",
  },
  services: {
    setup: "We don't do basic.",
    punch: "Basic is what AI does for free.",
    note: "If a chatbot can do the job, we'll tell you. We take on the work that needs architecture, integrations and judgement.",
  },
  work: {
    setup: "Built with AI when it's faster.",
    punch: "Built by hand when it matters.",
    note: "We use AI as a power tool, not a crutch. Every line that ships is reviewed, tested and owned by an engineer.",
  },
  products: {
    setup: "Templates launch.",
    punch: "Engineering lasts.",
    note: "MinionHR, RankDominator and CraftMinion run real teams every day. That's the standard we build client work to.",
  },
  blog: {
    setup: "Prompts make drafts.",
    punch: "Engineers make products.",
    note: "We write about what we actually ship: the stack, the numbers and the mistakes, so you can decide with real data.",
  },
  contact: {
    setup: "Your competitors hired AI.",
    punch: "Hire the engineer who controls it.",
    note: "Thirty minutes, no pitch deck. Tell us what you're trying to build and we'll tell you the fastest honest way to get there.",
  },
  industries: {
    setup: "Your industry doesn't need another template.",
    punch: "It needs a system built for how you sell.",
    note: "We map how leads actually reach you, then engineer the site, content and follow-up around it.",
  },
} satisfies Record<string, EdgeLine>;

export type EdgeKey = keyof typeof edgeLines;

/** Short proof chips that sit under every tagline band. */
export const edgeProof = [
  { value: "B.Sc. in CSE", label: "Pabna University of Science & Technology" },
  { value: "6,459", label: "commits shipped in 2026" },
  { value: "3", label: "SaaS products live" },
  { value: "AI + hand-built", label: "we use both, you get the best of each" },
];

export const GITHUB_2026 = {
  commits: "6,459",
  streak: "143",
  repos: "42",
  peakDay: "53",
  topLanguage: "JavaScript",
};

export const UNIVERSITY = {
  name: "Pabna University of Science and Technology",
  short: "PUST",
  degree: "B.Sc. in Computer Science & Engineering",
  url: "https://www.pust.ac.bd/",
};

export const credentials = [
  {
    title: "Complete Web Development",
    issuer: "Programming Hero",
    detail: "Completion with Excellence, Batch 13: React, Next.js, Node.js, Express, MongoDB and AI-assisted development.",
    year: "2026",
    img: "/images/credentials/programming-hero-web-dev.webp",
    width: 1614,
    height: 1247,
  },
  {
    title: "Introduction to Google Cloud Platform",
    issuer: "Simplilearn SkillUp",
    detail: "Cloud fundamentals on Google Cloud: compute, storage and deployment basics.",
    year: "2022",
    img: "/images/credentials/simplilearn-gcp.webp",
    width: 1195,
    height: 832,
  },
];
