"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Users,
  Filter,
  Workflow,
  Github,
  Infinity,
  Container,
  Leaf,
  Zap,
  Bot,
} from "lucide-react";
import { site } from "@/lib/data/site";


const badgeText = "font-black tracking-tight leading-none";
const letterBox = `${badgeText} flex h-8 w-8 items-center justify-center rounded-md text-[11px]`;

type TechBadge = { name: string; pos: string; icon: ReactNode };

// "hidden lg:flex" badges are desktop-only extras; the rest also show on small screens.
const techBadges: TechBadge[] = [
  // ---- Left side: developer stack ----
  {
    name: "n8n",
    pos: "flex left-0 top-[8%]",
    icon: (
      <svg className="h-7 w-7 text-[#EA4B71]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="5" cy="12" r="3" fill="currentColor" />
        <circle cx="19" cy="6" r="3" fill="currentColor" />
        <circle cx="19" cy="18" r="3" fill="currentColor" />
        <path d="M5 12L19 6M5 12L19 18" />
      </svg>
    ),
  },
  {
    name: "React",
    pos: "flex left-0 top-[26%] lg:left-9 lg:top-[17%]",
    icon: (
      <svg className="h-8 w-8 text-[#61DAFB]" viewBox="-12 -12 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle r="2" fill="currentColor" stroke="none" />
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    pos: "flex left-0 top-[44%] lg:top-[26%]",
    icon: <span className={`${letterBox} items-end justify-end bg-[#3178C6] p-0.5 text-[13px] text-white`}>TS</span>,
  },
  {
    name: "JavaScript",
    pos: "flex left-0 top-[62%] lg:left-9 lg:top-[35%]",
    icon: <span className={`${letterBox} items-end justify-end bg-[#F7DF1E] p-0.5 text-[13px] text-slate-900`}>JS</span>,
  },
  {
    name: "HTML5",
    pos: "hidden lg:flex left-0 top-[44%]",
    icon: <span className={`${letterBox} bg-[#E34F26] text-white`}>HTML</span>,
  },
  {
    name: "CSS3",
    pos: "hidden lg:flex left-9 top-[53%]",
    icon: <span className={`${letterBox} bg-[#1572B6] text-white`}>CSS</span>,
  },
  {
    name: "Node.js",
    pos: "hidden lg:flex left-0 top-[62%]",
    icon: (
      <svg className="h-8 w-8 text-[#339933]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 1.5l9.5 5.5v11L12 23.5 2.5 18V7L12 1.5z" />
        <text x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff" fontFamily="Inter, sans-serif">N</text>
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    pos: "hidden lg:flex left-9 top-[71%]",
    icon: (
      <svg className="h-7 w-7 text-[#06B6D4]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
      </svg>
    ),
  },
  // ---- Right side: SEO + GoHighLevel + growth ----
  {
    name: "GoHighLevel",
    pos: "flex right-24 top-[3%] sm:right-28 lg:right-[72px] lg:top-[2%]",
    icon: (
      <span className={`${badgeText} flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-blue-600 text-[11px] text-white`}>GHL</span>
    ),
  },
  {
    name: "SEO",
    pos: "flex right-2 top-[12%] lg:right-0 lg:top-[8%]",
    icon: (
      <svg className="h-7 w-7 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="M21 21l-5.2-5.2" />
        <path d="M7.5 12l2-2.2 1.8 1.4 2.2-3" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    pos: "flex right-0 top-[27%] lg:right-[72px] lg:top-[16%]",
    icon: <span className={`${badgeText} flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-[15px] text-white`}>N</span>,
  },
  {
    name: "Google Analytics",
    pos: "hidden lg:flex right-0 top-[24%]",
    icon: <BarChart3 className="h-7 w-7 text-[#F9AB00]" strokeWidth={2.6} />,
  },
  {
    name: "GHL CRM",
    pos: "hidden lg:flex right-[72px] top-[32%]",
    icon: <Users className="h-7 w-7 text-[#2563EB]" strokeWidth={2.2} />,
  },
  {
    name: "Sales Funnels",
    pos: "hidden lg:flex right-0 top-[40%]",
    icon: <Filter className="h-7 w-7 text-[#7C3AED]" strokeWidth={2.2} />,
  },
  {
    name: "Workflow Automation",
    pos: "hidden lg:flex right-[72px] top-[48%]",
    icon: <Workflow className="h-7 w-7 text-[#10B981]" strokeWidth={2.2} />,
  },
  {
    name: "GitHub",
    pos: "hidden lg:flex right-0 top-[56%]",
    icon: <Github className="h-7 w-7 text-slate-900" strokeWidth={2} />,
  },
];

const expertise: { name: string; icon: ReactNode }[] = [
  { name: "TypeScript", icon: <span className={`${letterBox} items-end justify-end bg-[#3178C6] p-0.5 text-[12px] text-white`}>TS</span> },
  { name: "JavaScript", icon: <span className={`${letterBox} items-end justify-end bg-[#F7DF1E] p-0.5 text-[12px] text-slate-900`}>JS</span> },
  { name: "PHP", icon: <span className={`${badgeText} flex h-8 w-9 items-center justify-center rounded-full bg-[#777BB4] text-[11px] italic text-white`}>php</span> },
  { name: "React", icon: techBadges[1].icon },
  { name: "Next.js", icon: <span className={`${badgeText} flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-[15px] text-white`}>N</span> },
  { name: "Node.js", icon: techBadges[6].icon },
  { name: "Python", icon: <span className={`${letterBox} bg-gradient-to-br from-[#3776AB] to-[#FFD43B] text-white`}>Py</span> },
  { name: "DevOps & CI/CD", icon: <Infinity className="h-7 w-7 text-indigo-500" strokeWidth={2.4} /> },
  { name: "Docker", icon: <Container className="h-7 w-7 text-[#2496ED]" strokeWidth={2.2} /> },
  { name: "Vercel", icon: <span className="h-0 w-0 border-x-[11px] border-b-[19px] border-x-transparent border-b-black" /> },
  { name: "MongoDB", icon: <Leaf className="h-7 w-7 text-[#47A248]" strokeWidth={2.4} /> },
  { name: "Supabase", icon: <Zap className="h-7 w-7 text-[#3ECF8E]" strokeWidth={2.4} /> },
  { name: "n8n", icon: techBadges[0].icon },
  { name: "AI agents", icon: <Bot className="h-7 w-7 text-violet-500" strokeWidth={2.2} /> },
  { name: "Tailwind CSS", icon: techBadges[7].icon },
  { name: "GoHighLevel", icon: techBadges[8].icon },
  { name: "Technical SEO", icon: techBadges[9].icon },
  { name: "GitHub", icon: <Github className="h-7 w-7 text-slate-900" strokeWidth={2} /> },
];

const proofStrip: { value: string; label: string; href?: string }[] = [
  { value: "<2 min", label: "lead response (from 6.5 hrs)", href: "/case-studies/lead-automation-pipeline" },
  { value: "3x", label: "form submissions in 90 days", href: "/case-studies/local-service-website-redesign" },
  { value: "480 → 2,100", label: "organic visits/month", href: "/case-studies/law-firm-service-pages" },
  // TODO(owner): the brief says "21+ US client engagements"; the site only backs "20+ businesses served"
  // (lib/data/stats.ts). Confirm the real figure, then update both places. See MANUAL_STEPS.md.
  { value: "20+", label: "businesses served across the US" },
];

type TrustedItem =
  | { kind: "logo"; name: string; src: string; width: number; height: number; className: string; label?: string }
  | { kind: "seo"; name: string; path: string };

// width/height are the files' intrinsic sizes so the browser reserves space (no layout shift).
const trustedItems: TrustedItem[] = [
  { kind: "logo", name: "Substance Law", src: "/images/trusted/substance-law.webp", width: 245, height: 79, className: "h-8 w-auto" },
  { kind: "seo", name: "Law Firm SEO", path: "M12 3v18M5 7h14M5 7l-3 7a3 3 0 006 0L5 7zm14 0l-3 7a3 3 0 006 0l-3-7z" },
  { kind: "logo", name: "Ohio Roof Masters", src: "/images/trusted/ohio-roof.webp", width: 79, height: 113, className: "h-11 w-auto" },
  { kind: "logo", name: "Maana Law", src: "/images/trusted/maana-law.png", width: 28, height: 28, className: "h-7 w-7", label: "Maana Law" },
  { kind: "seo", name: "Roofing SEO", path: "M2 12l10-9 10 9M5 10v10h14V10" },
  { kind: "logo", name: "Growminion", src: "/images/trusted/growminion-mark.png", width: 256, height: 256, className: "h-8 w-8", label: "Growminion" },
  { kind: "seo", name: "Local SEO", path: "M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12zm0-9a3 3 0 100-6 3 3 0 000 6z" },
];

function TrustedLogos() {
  return (
    <>
      {trustedItems.map((t) => {
        const isGrowMinion = t.name === "Growminion";
        const Tag = isGrowMinion ? "a" : "div";
        return (
        <Tag
          key={t.name}
          title={t.name}
          {...(isGrowMinion ? { href: site.growminionUrl, target: "_blank", rel: "noopener noreferrer" } : {})}
          className={`flex shrink-0 items-center gap-2 text-sm font-bold transition-colors sm:text-base ${isGrowMinion ? "text-slate-800 hover:text-slate-950" : "text-slate-500 hover:text-slate-800"}`}
        >
          {t.kind === "logo" ? (
            <>
              <Image
                src={t.src}
                alt={`${t.name} logo`}
                width={t.width}
                height={t.height}
                sizes="96px"
                className={`${t.className} object-contain`}
              />
              {/* The logo's alt already names the client, so the visible label is decorative for screen readers. */}
              {t.label && <span aria-hidden="true" className="whitespace-nowrap">{t.label}</span>}
            </>
          ) : (
            <>
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={t.path} />
              </svg>
              <span className="whitespace-nowrap">{t.name}</span>
            </>
          )}
        </Tag>
        );
      })}
    </>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-x-clip bg-gradient-to-b from-[#F8FAFF] via-[#F1F5FD] to-[#FFFFFF] text-slate-900 pt-8 pb-0 sm:pt-14 lg:pt-8">
      {/* Background ambient radial glow accents */}
      <div
        className="pointer-events-none absolute -top-40 right-10 h-[650px] w-[650px] rounded-full bg-blue-100/50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/4 -left-32 h-[500px] w-[500px] rounded-full bg-indigo-50/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-px mx-auto max-w-[1400px] lg:px-10 xl:px-16">
        <div className="grid grid-cols-1 items-end gap-12 lg:items-start lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 xl:gap-24">
          {/* ================= LEFT COLUMN ================= */}
          <div className="relative z-10 flex flex-col pt-2 pb-16 lg:pb-24 lg:pr-4 xl:-ml-6">
            {/* Main Headline */}
            <h1 className="font-display text-[32px] sm:text-5xl lg:text-[50px] xl:text-[54px] font-extrabold tracking-tight text-slate-900 leading-[1.12] text-balance">
              <span className="block text-slate-400">AI writes code.</span>
              <span className="block">We engineer what it can&apos;t.</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600 font-normal">
              DeployHobe is an AI-native engineering studio. We build conversion websites, AI agents, n8n automations and custom SaaS that templates
              and chatbots can&apos;t. AI when it&apos;s faster, hand-built engineering when it matters, and a CSE-trained engineer accountable for every line.
            </p>

            {/* Dual CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={site.bookCallLink}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-200 hover:bg-blue-700 hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0"
              >
                Let&apos;s Build Together
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center justify-center rounded-full border border-slate-200/90 bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:bg-slate-50 hover:border-slate-300 hover:shadow hover:-translate-y-0.5 active:translate-y-0"
              >
                Explore Our Work
              </Link>
            </div>

            {/* Proof strip: every figure comes from a published case study (or the site's stats). */}
            <ul aria-label="Results from client work" className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 border-t border-slate-200/80 pt-8">
              {proofStrip.map((item) => {
                const inner = (
                  <>
                    <span className="block font-display text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
                      {item.value}
                    </span>
                    <span className="mt-0.5 block text-xs sm:text-sm leading-snug text-slate-600">{item.label}</span>
                  </>
                );
                return (
                  <li key={item.label}>
                    {item.href ? (
                      <Link href={item.href} className="group block rounded-lg hover:[&>span:first-child]:text-blue-700">
                        {inner}
                      </Link>
                    ) : (
                      inner
                    )}
                  </li>
                );
              })}
            </ul>

          </div>

          {/* ================= RIGHT COLUMN (PORTRAIT + BENTO CARDS) ================= */}
          <div className="relative mx-auto flex w-full overflow-visible items-end justify-center lg:justify-end lg:pr-4 xl:pr-0 min-h-[520px] sm:min-h-[640px] lg:h-[calc(100svh-96px)] lg:min-h-[520px] lg:max-h-[820px]">
            {/* 1. Backdrop Architectural Circle Halo (Layer z-10) */}
            <div
              className="pointer-events-none absolute left-1/2 lg:left-auto lg:right-0 bottom-[10%] -translate-x-1/2 lg:translate-x-0 z-10 h-[380px] w-[380px] sm:h-[480px] sm:w-[480px] lg:h-[540px] lg:w-[540px] rounded-full bg-gradient-to-tr from-blue-200/70 via-blue-100/80 to-indigo-100/60 shadow-[0_0_90px_rgba(59,130,246,0.18)]"
              aria-hidden="true"
            />

            {/* 2. Hand-drawn sunshine sparks above Sani's head (Layer z-30) */}
            <div className="absolute top-2 sm:top-6 right-14 sm:right-20 lg:right-24 z-30 pointer-events-none">
              <svg className="h-8 w-8 sm:h-10 sm:w-10 text-amber-400" viewBox="0 0 32 32" fill="none">
                <path d="M6 24L2 28" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M16 12V4" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M24 20L30 16" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
              </svg>
            </div>

            {/* 3. Floating tech-stack logo badges (Layer z-30) */}
            {techBadges.map((t, i) => (
              <div
                key={t.name}
                title={t.name}
                aria-hidden="true"
                style={{ animationDuration: `${4 + (i % 4) * 0.5}s`, animationDelay: `${i * 0.25}s` }}
                className={`absolute z-30 h-12 w-12 sm:h-[52px] sm:w-[52px] items-center justify-center rounded-2xl border border-slate-100 bg-white/95 shadow-xl shadow-slate-200/80 animate-bob ${t.pos}`}
              >
                {t.icon}
              </div>
            ))}

            {/* 7. Grounded Coffee Mug Accent (Bottom Right, Layer z-30) */}
            <div className="absolute right-0 sm:right-2 bottom-0 z-30 pointer-events-none hidden">
              <div className="relative flex flex-col items-center justify-center rounded-xl bg-slate-900 text-white px-3.5 py-3 shadow-lg border border-slate-800">
                <span className="text-[9px] font-black tracking-wider uppercase text-amber-400 leading-tight">
                  Better Ideas
                </span>
                <span className="text-[8px] font-bold tracking-wide uppercase text-slate-300 leading-tight">
                  Bigger Results
                </span>
                {/* Mug handle */}
                <span className="absolute -right-2.5 top-2.5 h-6 w-3 rounded-r-lg border-2 border-slate-900 bg-transparent" />
              </div>
            </div>

            {/* 8. Dominant Portrait Cutout of the founder (Layer z-20) */}
            <div className="relative z-20 flex items-end justify-center lg:justify-end overflow-visible">
              <Image
                src="/images/heo-main.png"
                alt="Abdul Kaiyum Sani, founder of DeployHobe"
                width={680}
                height={884}
                priority
                sizes="(max-width: 640px) 440px, (max-width: 1024px) 500px, 620px"
                className="relative z-20 h-[560px] sm:h-[640px] lg:h-[calc(100svh-104px)] lg:min-h-[500px] lg:max-h-[800px] w-auto object-contain select-none pointer-events-none lg:[mask-image:linear-gradient(to_bottom,black_88%,transparent)]"
              />
            </div>
          </div>
                </div>

        {/* ================= TRUSTED BY + EXPERTISE (full width) ================= */}
        <div className="relative z-30 -mt-6 pb-12 pt-8 lg:-mt-10">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="font-display text-lg font-bold text-slate-900 sm:text-xl">Trusted by businesses. Fluent in the whole stack.</p>
            <p className="text-sm text-slate-500">Clients we&apos;ve shipped for, and the tools we ship with</p>
          </div>
          <div className="marquee-mask relative mt-6 overflow-hidden">
            <div className="flex w-max items-center trusted-marquee hover:[animation-play-state:paused]" style={{ animationDuration: "40s" }}>
              <div className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14">
                <TrustedLogos />
              </div>
              <div className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14" aria-hidden="true">
                <TrustedLogos />
              </div>
            </div>
          </div>
          <div className="marquee-mask relative mt-5 overflow-hidden">
            <ul className="flex w-max items-center edge-marquee-left hover:[animation-play-state:paused]" aria-label="Our expertise">
              {[0, 1].map((dup) => (
                <li key={dup} aria-hidden={dup === 1} className="flex shrink-0 items-center gap-3 pr-3">
                  {expertise.map((e) => (
                    <span key={e.name} className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white py-2 pl-2 pr-4 shadow-sm">
                      <span className="flex h-8 w-8 items-center justify-center">{e.icon}</span>
                      <span className="whitespace-nowrap text-sm font-semibold text-slate-700">{e.name}</span>
                    </span>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

    </section>
  );
}
