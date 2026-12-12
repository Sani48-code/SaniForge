import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { edgeLines, edgeProof, type EdgeKey } from "@/lib/data/edge";
import { site } from "@/lib/data/site";

/** Honeycomb texture, taken from the DH hexagon mark. */
export function HexPattern({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}>
      <defs>
        <pattern id={id} width="56" height="97" patternUnits="userSpaceOnUse" patternTransform="scale(0.9)">
          <path d="M28 0l28 16v32L28 64 0 48V16zM28 64l28 16v33M28 64L0 80v33" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/**
 * A "pick-up line" band: a two-beat line, a short note and the proof behind it.
 * Drop one on any page with the key that fits the page.
 */
export default function EdgeBand({ variant, compact = false, className = "" }: { variant: EdgeKey; compact?: boolean; className?: string }) {
  const line = edgeLines[variant];
  return (
    <section aria-label="Why DeployHobe" className={`relative isolate overflow-hidden bg-[#070B1A] text-white ${className}`}>
      <HexPattern id={`hex-${variant}`} className="text-amber-300/[0.07] [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
      <div aria-hidden className="absolute -right-24 top-1/2 -z-10 h-72 w-72 -translate-y-1/2 rounded-full bg-amber-400/15 blur-3xl" />

      <div className={`container-px relative mx-auto max-w-[1200px] ${compact ? "py-14 sm:py-16" : "py-20 sm:py-24"}`}>
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <Image src="/images/deployhobe-mark.png" alt="" width={44} height={44} className="h-10 w-10" />
            <p className={`mt-6 max-w-4xl font-display font-extrabold leading-[1.02] tracking-tight text-balance ${compact ? "text-4xl sm:text-5xl" : "text-[40px] sm:text-6xl lg:text-7xl"}`}>
              <span className="block text-white/45">{line.setup}</span>
              <span className="block bg-gradient-to-r from-[#FDE047] via-[#FBBF24] to-[#F59E0B] bg-clip-text text-transparent">{line.punch}</span>
            </p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{line.note}</p>
          </div>
          <Link
            href={site.bookCallLink}
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 px-6 py-3.5 text-sm font-semibold text-[#0B1A3D] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
          >
            Talk to an engineer
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {!compact && (
          <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
            {edgeProof.map((p) => (
              <li key={p.value} className="bg-[#0A1024] px-5 py-5">
                <span className="block font-display text-xl font-extrabold text-white sm:text-2xl">{p.value}</span>
                <span className="mt-1 block text-xs leading-snug text-white/55 sm:text-sm">{p.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
