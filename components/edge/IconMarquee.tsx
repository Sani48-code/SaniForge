import type { ReactNode } from "react";
import { Bot, Database, Globe, LineChart, Search, ServerCog, Sparkles, Workflow, Zap, Leaf, LayoutTemplate, ShieldCheck } from "lucide-react";

type Item = { label: string; sub: string; icon: ReactNode; ring: string };

const box = "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl";

const REACT = (
  <svg className="h-7 w-7 text-[#61DAFB]" viewBox="-12 -12 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
    <circle r="2" fill="currentColor" stroke="none" />
    <ellipse rx="11" ry="4.2" />
    <ellipse rx="11" ry="4.2" transform="rotate(60)" />
    <ellipse rx="11" ry="4.2" transform="rotate(120)" />
  </svg>
);
const N8N = (
  <svg className="h-7 w-7 text-[#EA4B71]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
    <circle cx="5" cy="12" r="3" fill="currentColor" />
    <circle cx="19" cy="6" r="3" fill="currentColor" />
    <circle cx="19" cy="18" r="3" fill="currentColor" />
    <path d="M5 12L19 6M5 12L19 18" />
  </svg>
);
const TAILWIND = (
  <svg className="h-7 w-7 text-[#38BDF8]" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6C13.7 10.6 15 12 18 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C16.3 6.2 15 4.8 12 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C10.3 13.4 9 12 6 12z" />
  </svg>
);
const letter = (t: string, cls: string) => <span className={`${box} !h-8 !w-8 !rounded-md text-[12px] font-black ${cls}`}>{t}</span>;

const rowA: Item[] = [
  { label: "Websites that sell", sub: "Next.js, Core Web Vitals", icon: <Globe className="h-6 w-6 text-sky-300" />, ring: "from-sky-400/25" },
  { label: "React", sub: "Interfaces", icon: REACT, ring: "from-cyan-400/25" },
  { label: "AI agents", sub: "Built on LLMs, checked by humans", icon: <Bot className="h-6 w-6 text-violet-300" />, ring: "from-violet-400/25" },
  { label: "Next.js", sub: "App Router, SSR", icon: letter("N", "bg-white text-black"), ring: "from-white/20" },
  { label: "n8n automation", sub: "Leads routed in < 2 min", icon: N8N, ring: "from-rose-400/25" },
  { label: "TypeScript", sub: "Typed end to end", icon: letter("TS", "bg-[#3178C6] text-white"), ring: "from-blue-400/25" },
  { label: "SaaS platforms", sub: "Auth, billing, dashboards", icon: <LayoutTemplate className="h-6 w-6 text-amber-300" />, ring: "from-amber-400/25" },
  { label: "Tailwind", sub: "Design systems", icon: TAILWIND, ring: "from-sky-400/25" },
];

const rowB: Item[] = [
  { label: "SEO engineering", sub: "Rankings you can check", icon: <Search className="h-6 w-6 text-emerald-300" />, ring: "from-emerald-400/25" },
  { label: "Node.js", sub: "APIs and services", icon: <ServerCog className="h-6 w-6 text-green-400" />, ring: "from-green-400/25" },
  { label: "Supabase", sub: "Postgres, auth", icon: <Zap className="h-6 w-6 text-emerald-400" />, ring: "from-emerald-400/25" },
  { label: "MongoDB", sub: "Document data", icon: <Leaf className="h-6 w-6 text-green-500" />, ring: "from-green-500/25" },
  { label: "Workflow design", sub: "CRM, GoHighLevel", icon: <Workflow className="h-6 w-6 text-teal-300" />, ring: "from-teal-400/25" },
  { label: "AI content systems", sub: "Drafted fast, edited by people", icon: <Sparkles className="h-6 w-6 text-yellow-300" />, ring: "from-yellow-400/25" },
  { label: "Analytics", sub: "GA4, Search Console, Clarity", icon: <LineChart className="h-6 w-6 text-orange-300" />, ring: "from-orange-400/25" },
  { label: "Secure by default", sub: "CSP, least privilege", icon: <ShieldCheck className="h-6 w-6 text-sky-300" />, ring: "from-sky-400/25" },
  { label: "Databases", sub: "Schema design", icon: <Database className="h-6 w-6 text-indigo-300" />, ring: "from-indigo-400/25" },
];

function Tile({ item }: { item: Item }) {
  return (
    <li className="mx-2 flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] py-3 pl-3 pr-6 backdrop-blur">
      <span className={`${box} bg-gradient-to-br ${item.ring} to-transparent ring-1 ring-inset ring-white/10`}>{item.icon}</span>
      <span>
        <span className="block whitespace-nowrap font-display text-base font-bold text-white">{item.label}</span>
        <span className="block whitespace-nowrap text-xs text-white/50">{item.sub}</span>
      </span>
    </li>
  );
}

function Row({ items, reverse }: { items: Item[]; reverse?: boolean }) {
  return (
    <div className="marquee-mask overflow-hidden">
      <div className={`flex w-max hover:[animation-play-state:paused] ${reverse ? "animate-marquee-right-slow" : "edge-marquee-left"}`}>
        {[0, 1].map((dup) => (
          <ul key={dup} aria-hidden={dup === 1} className="flex shrink-0">
            {items.map((it) => (
              <Tile key={it.label} item={it} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Two-row icon carousel of what we build and the stack we build it with. */
export default function IconMarquee() {
  return (
    <div className="space-y-3 border-y border-white/5 bg-[#0A1024] py-6">
      <h2 className="sr-only">What we build and the stack we use</h2>
      <Row items={rowA} />
      <Row items={rowB} reverse />
    </div>
  );
}
