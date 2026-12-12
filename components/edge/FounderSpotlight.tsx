import Image from "next/image";
import { Facebook, Github, GraduationCap, Linkedin, Flame, GitCommitHorizontal, FolderGit2, Award } from "lucide-react";
import Reveal from "@/components/projects/Reveal";
import { AUTHOR_NAME, SOCIAL_LINKS } from "@/lib/site";
import { site } from "@/lib/data/site";
import { linkifyGrowMinion } from "@/lib/linkify-growminion";
import { credentials, GITHUB_2026, UNIVERSITY } from "@/lib/data/edge";
import { HexPattern } from "./EdgeBand";

const githubStats = [
  { icon: GitCommitHorizontal, value: GITHUB_2026.commits, label: "commits in 2026", color: "text-lime-300" },
  { icon: Flame, value: `${GITHUB_2026.streak} days`, label: "longest coding streak", color: "text-pink-300" },
  { icon: FolderGit2, value: GITHUB_2026.repos, label: "repositories shipped", color: "text-violet-300" },
];

export default function FounderSpotlight() {
  return (
    <section id="founder" aria-labelledby="founder-title" className="relative isolate overflow-hidden py-20 sm:py-28">
      <HexPattern id="hex-founder" className="text-white/[0.035]" />
      <div aria-hidden className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="container-px relative mx-auto max-w-[1200px]">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* ---------- Left: intro video + identity plate ---------- */}
          <Reveal>
            <div className="relative rounded-[28px] bg-gradient-to-br from-amber-300 via-amber-500 to-orange-500 p-[2px] shadow-[0_40px_80px_-40px_rgba(251,191,36,0.55)]">
              <div className="relative aspect-video overflow-hidden rounded-[26px] bg-black">
                <video
                  src="/video/intro-main.mp4"
                  className="h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  controlsList="nodownload"
                  aria-label={`Intro video: ${AUTHOR_NAME}, founder of DeployHobe`}
                />
              </div>
            </div>

            <div className="mt-5 flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0B1022] p-4">
              <Image src="/images/deployhobe-mark.png" alt="DeployHobe logo" width={56} height={56} className="h-14 w-14" />
              <div className="min-w-0">
                <p className="font-display text-lg font-bold leading-tight">{AUTHOR_NAME}</p>
                <p className="text-sm text-white/60">Founder &amp; Lead Engineer, DeployHobe</p>
              </div>
              <a
                href={site.growminionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto hidden shrink-0 items-center gap-2 rounded-xl border border-white/10 px-3 py-2 transition-colors hover:border-[#F5D90A]/50 sm:flex"
              >
                <Image src="/images/growminion-logo.png" alt="GrowMinion" width={884} height={273} className="h-5 w-auto" />
                <span className="text-[11px] leading-tight text-white/60">Core team</span>
              </a>
            </div>

            <ul className="mt-5 grid grid-cols-3 gap-3">
              {githubStats.map((s) => (
                <li key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <s.icon size={18} className={s.color} aria-hidden />
                  <p className={`mt-3 font-display text-xl font-extrabold sm:text-2xl ${s.color}`}>{s.value}</p>
                  <p className="text-xs leading-snug text-white/55">{s.label}</p>
                </li>
              ))}
            </ul>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="me noopener" className="mt-3 inline-flex items-center gap-1.5 text-xs text-white/50 underline-offset-4 hover:text-white/80 hover:underline">
              <Github size={13} /> From his 2026 GitHub year in review
            </a>

            {/* Certificates */}
            <h3 className="mt-8 flex items-center gap-2 font-display text-base font-bold text-white/90">
              <Award size={17} className="text-amber-300" aria-hidden /> Certifications
            </h3>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {credentials.map((c) => (
                <li key={c.title} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0B1022]">
                  <a href={c.img} target="_blank" rel="noopener" className="block">
                    <div className="relative aspect-[16/10] overflow-hidden bg-white">
                      <Image
                        src={c.img}
                        alt={`${c.title} certificate from ${c.issuer}, awarded to ${AUTHOR_NAME}`}
                        fill
                        sizes="(max-width: 640px) 100vw, 300px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-xs font-semibold text-amber-300">
                        {c.issuer}, {c.year}
                      </p>
                      <p className="mt-1 font-display font-bold leading-snug">{c.title}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>

          </Reveal>

          {/* ---------- Right: story + academic proof ---------- */}
          <Reveal delay={0.1}>
            <p className="text-sm font-semibold text-amber-300">Meet the founder</p>
            <h2 id="founder-title" className="mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              A computer scientist who ships, not a prompt operator.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/75">
              {linkifyGrowMinion(
                `${AUTHOR_NAME} founded DeployHobe in 2023. He studied Computer Science & Engineering, then spent the next years shipping: client websites, n8n automations and three SaaS products as a core team member at GrowMinion.`
              )}
            </p>
            <p className="mt-4 leading-relaxed text-white/65">
              He uses AI every day, the way a good engineer uses any power tool. It writes the first draft fast. He decides the architecture, checks every
              line and makes it hold up in production. That split is the whole idea behind DeployHobe.
            </p>

            {/* Degree */}
            <div className="mt-8 flex gap-4 rounded-2xl border border-amber-300/30 bg-gradient-to-r from-amber-300/10 to-transparent p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-300 text-[#0B1A3D]">
                <GraduationCap size={24} aria-hidden />
              </span>
              <div>
                <p className="font-display text-lg font-bold">{UNIVERSITY.degree}</p>
                <p className="text-sm text-white/70">{UNIVERSITY.name}</p>
                <p className="mt-2 text-sm text-white/55">Data structures, algorithms, databases, networking, operating systems and software engineering.</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold text-sky-300">
              <a href={SOCIAL_LINKS.linkedin} rel="me noopener" target="_blank" className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-sky-200">
                <Linkedin size={15} /> LinkedIn
              </a>
              <a href={SOCIAL_LINKS.github} rel="me noopener" target="_blank" className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-sky-200">
                <Github size={15} /> GitHub
              </a>
              <a href={SOCIAL_LINKS.facebook} rel="me noopener" target="_blank" className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-sky-200">
                <Facebook size={15} /> Facebook
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
