import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqSchema, softwareProductSchema } from "@/lib/schema";
import { builtProducts, getBuiltProduct, productFaqs, BUILT_FOR, GROWMINION_URL } from "@/lib/data/built-products";
import { site } from "@/lib/data/site";
import EdgeBand from "@/components/edge/EdgeBand";
import { AUTHOR_NAME } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams() {
  return builtProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params | Promise<Params> }): Promise<Metadata> {
  const { slug } = await Promise.resolve(params);
  const p = getBuiltProduct(slug);
  if (!p) return {};
  return buildMetadata({ title: p.seoTitle, description: p.seoDescription, path: `/products/${p.slug}` });
}

export default async function ProductPage({ params }: { params: Params | Promise<Params> }) {
  const { slug } = await Promise.resolve(params);
  const p = getBuiltProduct(slug);
  if (!p) notFound();

  const path = `/products/${p.slug}`;
  const faqs = productFaqs(p);
  const others = builtProducts.filter((o) => o.slug !== p.slug);

  return (
    <div className="bg-[#070B1A] font-sans text-white">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Products", path: "/products" },
            { name: p.name, path },
          ]),
          softwareProductSchema({ name: p.name, description: p.summary, url: p.url, path, image: p.image, appCategory: p.appCategory }),
          faqSchema(faqs),
        ]}
      />

      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -left-32 -top-24 h-[28rem] w-[28rem] rounded-full blur-3xl" style={{ background: `${p.accent}33` }} />
        <div className="container-px relative mx-auto max-w-[1200px] py-16 sm:py-24">
          <nav aria-label="Breadcrumb" className="text-xs text-white/50">
            <Link href="/products" className="hover:text-white">Products</Link> <span className="mx-1.5">/</span> {p.name}
          </nav>
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold" style={{ color: p.accent }}>{p.category}</p>
              <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">{p.name}</h1>
              <p className="mt-5 text-lg text-white/85 sm:text-xl">{p.tagline}</p>
              <p className="mt-6 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/75">
                Designed and built by{" "}
                <Link href="/about" className="font-semibold text-white underline decoration-amber-400/60 underline-offset-4">{AUTHOR_NAME}</Link>, founder of DeployHobe, for{" "}
                <a href={GROWMINION_URL} target="_blank" rel="noopener" className="font-semibold text-white underline decoration-amber-400/60 underline-offset-4">{BUILT_FOR}</a>.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={p.url} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFD84D] to-[#FF9F1A] px-6 py-3.5 text-sm font-semibold text-[#111]">
                  Open live product <ArrowUpRight size={16} />
                </a>
                <Link href={site.bookCallLink} className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold hover:bg-white/10">
                  Build something similar
                </Link>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
              <Image src={p.image} alt={p.imageAlt} width={1600} height={1000} priority className="h-auto w-full rounded-xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="container-px mx-auto grid max-w-[1200px] gap-12 pb-20 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">What {p.name} does</h2>
          <p className="mt-4 leading-relaxed text-white/70">{p.summary}</p>
          <h3 className="mt-10 font-display text-xl font-bold">The problem it solves</h3>
          <p className="mt-3 leading-relaxed text-white/70">{p.problem}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold">Features</h2>
          <ul className="mt-5 space-y-3">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-white/80">
                <Check size={18} className="mt-0.5 shrink-0" style={{ color: p.accent }} />
                {f}
              </li>
            ))}
          </ul>
          <h3 className="mt-8 text-sm font-semibold text-white/60">Built with</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75">{s}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="container-px mx-auto max-w-3xl pb-20">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">Questions about {p.name}</h2>
        <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10">
          {faqs.map((f) => (
            <div key={f.q} className="p-6">
              <h3 className="font-semibold">{f.q}</h3>
              <p className="mt-2 leading-relaxed text-white/70">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="container-px mx-auto max-w-[1200px] py-16">
          <h2 className="font-display text-xl font-bold">Other products we built</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {others.map((o) => (
              <Link key={o.slug} href={`/products/${o.slug}`} className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:bg-white/[0.06]">
                <p className="text-sm font-semibold" style={{ color: o.accent }}>{o.category}</p>
                <p className="mt-2 font-display text-2xl font-bold">{o.name}</p>
                <p className="mt-2 text-white/65">{o.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300">
                  See {o.name} <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <EdgeBand variant="products" compact />
    </div>
  );
}
