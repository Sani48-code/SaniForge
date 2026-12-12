import type { Metadata } from "next";
import { site } from "@/lib/data/site";
import { buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { websiteSchema, homePageSchema } from "@/lib/schema";
import Hero from "@/components/home/Hero";
import AboutSection from "@/components/home/AboutSection";
import ExperienceSection from "@/components/home/ExperienceSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import WorkSection from "@/components/home/WorkSection";
import BuiltProductsSection from "@/components/home/BuiltProductsSection";
import BlogPreview from "@/components/home/BlogPreview";
import ContactSection from "@/components/home/ContactSection";
import EdgeBand from "@/components/edge/EdgeBand";

export const metadata: Metadata = buildMetadata({
  title: site.title,
  absoluteTitle: true,
  description: site.description,
  path: "/",
  type: "website",
  // app/opengraph-image.tsx provides the share image for this route.
  image: null,
});

export default function HomePage() {
  return (
    <>
      {/* WebSite drives the site name; the company entity (logo) comes from the root layout. */}
      <JsonLd data={[websiteSchema(), homePageSchema()]} />
      <Hero />
      <AboutSection />
      <ExperienceSection />
      <EdgeBand variant="home" />
      <WhyChooseUsSection />
      <WorkSection />
      <BuiltProductsSection />
      <BlogPreview />
      <ContactSection />
    </>
  );
}
