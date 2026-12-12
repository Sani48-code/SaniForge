import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, softwareProductSchema } from "@/lib/schema";
import { builtProducts, BUILT_FOR, GROWMINION_URL } from "@/lib/data/built-products";
import { site } from "@/lib/data/site";
import { AUTHOR_NAME } from "@/lib/site";
import EdgeBand from "@/components/edge/EdgeBand";
import Reveal from "@/components/projects/Reveal";

export const metadata: Metadata = buildMetadata({
  title: "Products We Built: MinionHR, RankDominator & CraftMinion",
  description:
    "MinionHR, RankDominator and CraftMinion: three live SaaS products built by Abdul Kaiyum Sani, founder of DeployHobe, for GrowMinion.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <div className="bg-[#070B1A] font-sans text-white">
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Products", path: "/products" }]),
          ...builtProducts.map((p) =>
            softwareProductSchema({
              name: p.name,
              description: p.summary,
              url: p.url,
              path: `/products/${p.slug}`,
              image: p.image,
              appCategory: p.appCategory,
            })
          ),
        ]}
      />

      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -left-32 -top-24 h-[28rem] w-[28rem] rounded-full bg-amber-500/20 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-24 top-24 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="container-px relative mx-auto max-w-[1200px] py-20 text-center sm:py-28">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-amber-300">
            Live SaaS products
          </p>
          <h1 className="mx-auto mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Products we built, and{" "}
            <span className="bg-gradient-to-r from-[#FFD84D] to-[#FF9F1A] bg-clip-text text-transparent">teams use every day</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            Our founder, {AUTHOR_NAME}, designed and built these three products for{" "}
            <a href={GROWMINION_URL} target="_blank" rel="noopener" className="font-semibold text-white underline decoration-amber-400/60 underline-offset-4 hover:decoration-amber-300">
              {BUILT_FOR}
            </a>
            : the interface, the backend and the database. All three are live.
          </p>
          <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
            {builtProducts.map((p) => (
              <a key={p.slug} href={`#${p.slug}`} className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold hover:bg-white/10">
                {p.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="container-px mx-auto max-w-[1200px] space-y-24 pb-24 sm:space-y-32">
        {builtProducts.map((p, i) => (
          <Reveal key={p.slug}>
            <section id={p.slug} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
                  <Image src={p.image} alt={p.imageAlt} width={1600} height={1000} className="h-auto w-full rounded-xl" />
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold" style={{ color: p.accent }}>
                  {p.category}
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{p.name}</h2>
                <p className="mt-3 text-lg text-white/85">{p.tagline}</p>
                <p className="mt-4 leading-relaxed text-white/65">{p.summary}</p>
                <ul className="mt-6 space-y-2.5">
                  {p.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-white/80">
                      <Check size={18} className="mt-0.5 shrink-0" style={{ color: p.accent }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-white/50">
                  Built by {AUTHOR_NAME} for {BUILT_FOR}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/products/${p.slug}`}
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFD84D] to-[#FF9F1A] px-6 py-3 text-sm font-semibold text-[#111] transition-transform hover:-translate-y-0.5"
                  >
                    How we built {p.name} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a href={p.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold hover:bg-white/10">
                    Open live product <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </section>
          </Reveal>
        ))}
      </div>

      <section className="border-t border-white/10 bg-gradient-to-b from-transparent to-amber-500/10">
        <div className="container-px mx-auto max-w-3xl py-20 text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Need a tool like these?</h2>
          <p className="mt-4 text-white/70">
            DeployHobe builds custom SaaS products and internal tools that replace the software you rent today.
          </p>
          <Link
            href={site.bookCallLink}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFD84D] to-[#FF9F1A] px-7 py-3.5 text-sm font-semibold text-[#111]"
          >
            Book a free 30-minute call <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <EdgeBand variant="products" />
    </div>
  );
}
