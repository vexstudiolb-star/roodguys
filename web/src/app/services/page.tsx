import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ServiceLink } from "@/components/ServiceLink";
import { breadcrumbSchema, createMetadata } from "@/lib/seo";
import { images, services } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Commercial Roofing Services",
  description:
    "Commercial roofing services in Sacramento and the Bay Area: TPO & flat roofs, coatings, leak repair, multi-family, healthcare, structural truss repair, and historic clay tile.",
  path: "/services",
  image: images.commercial,
  imageAlt: "Commercial TPO roofing installation",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <PageHero
        eyebrow="Services"
        title="Full-spectrum commercial roofing."
        description="Systems, coatings, repairs, and structural work delivered by in-house crews—engineered for commercial scale and operational continuity."
        image={images.commercial}
        imageAlt="Commercial TPO roofing installation"
      />

      <section className="section">
        <div className="wrap">
          <div className="service-grid">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={i * 60}>
                <ServiceLink service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
