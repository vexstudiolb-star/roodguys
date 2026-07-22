import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import {
  breadcrumbSchema,
  createMetadata,
  serviceSchema,
} from "@/lib/seo";
import { getService, services, site } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service" };

  return createMetadata({
    title: service.title,
    description: `${service.summary} Commercial roofing by ${site.name} in Sacramento and the Bay Area. In-house crews. License #${site.license}.`,
    path: `/services/${service.slug}`,
    image: service.image,
    imageAlt: `${service.title} by Roof Guys`,
    keywords: [
      service.title,
      `${service.title} Sacramento`,
      "commercial roofing Sacramento",
      site.name,
    ],
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: service.title },
  ];

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Service"
        title={service.title}
        description={service.summary}
        image={service.image}
        imageAlt={`${service.title} — commercial roofing by Roof Guys`}
        ctaHref="/contact"
        ctaLabel="Request a Quote"
      />

      <section className="section">
        <div className="wrap">
          <Breadcrumbs items={breadcrumbs} />
          <div className="detail-grid">
            <Reveal>
              <div className="prose">
                {service.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={100}>
              <aside className="side-panel">
                <h2 className="side-panel__title">At a glance</h2>
                <ul>
                  {service.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link href="/contact" className="btn">
                  Discuss This Service
                </Link>
                <a
                  href={site.phoneHref}
                  className="btn btn--outline"
                  style={{ marginTop: "0.75rem", width: "100%" }}
                >
                  {site.phone}
                </a>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <Reveal>
            <div className="section__head">
              <p className="eyebrow">Related</p>
              <h2>Continue exploring capabilities.</h2>
            </div>
          </Reveal>
          <div className="service-grid">
            {related.map((item, i) => (
              <Reveal key={item.slug} delay={i * 70}>
                <Link href={`/services/${item.slug}`} className="service-link">
                  <div className="service-link__media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={`${item.title} commercial roofing service`}
                    />
                  </div>
                  <div className="service-link__body">
                    <h3>{item.title}</h3>
                    <p>{item.short}</p>
                    <span className="text-link">Explore service</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
