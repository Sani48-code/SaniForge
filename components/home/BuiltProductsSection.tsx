import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { builtProducts, BUILT_FOR } from "@/lib/data/built-products";

/** Homepage strip for the three SaaS products our founder built: MinionHR, RankDominator, CraftMinion. */
export default function BuiltProductsSection() {
  return (
    <section className="bg-[#070B1A] py-24 text-white sm:py-28">
      <div className="container-px mx-auto max-w-content">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Products we built,{" "}
              <span className="bg-gradient-to-r from-[#FFD84D] to-[#FF9F1A] bg-clip-text text-transparent">live and in daily use</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/65 sm:text-lg">
              Our founder designed and built three SaaS products for {BUILT_FOR}, from the interface to the database.
            </p>
          </div>
          <Link href="/products" className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-amber-300">
            All products <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {builtProducts.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-white/25 hover:bg-white/[0.06]"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-white/5">
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm font-semibold" style={{ color: p.accent }}>{p.category}</p>
                <h3 className="mt-2 font-display text-2xl font-bold">{p.name}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-white/65">{p.tagline}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                  See {p.name} <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
