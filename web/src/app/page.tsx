import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ServiceLink } from "@/components/ServiceLink";
import { createMetadata } from "@/lib/seo";
import { clients, images, services, site } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: site.name,
  description:
    "Commercial roofing contractor in Sacramento and the Bay Area. In-house crews for TPO, coatings, leak repair, healthcare roofing, and structural repairs. License #625052.",
  path: "/",
  image: images.hero,
  imageAlt: "Commercial flat roof installation by Roof Guys in Sacramento",
});

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero__media" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images.hero}
            alt="Commercial flat roof on a Sacramento building"
            fetchPriority="high"
          />
          <div className="home-hero__veil" />
        </div>
        <div className="home-hero__content">
          <p className="brand-lockup">{site.name}</p>
          <h1>Commercial roofing done right. No subcontractors. No shortcuts.</h1>
          <p className="lede">
            In-house crews protecting commercial, healthcare, and multi-family
            properties from the Sacramento Valley to the Bay Area.
          </p>
          <div className="cta-row">
            <Link href="/contact" className="btn">
              Request a Quote
            </Link>
            <Link href="/services" className="btn btn--ghost">
              View Services
            </Link>
          </div>
          <div className="home-hero__meta">
            <span>{site.years} Years</span>
            <span>License #{site.license}</span>
            <span>In-House Crews</span>
          </div>
        </div>
      </section>

      <section className="promise">
        <div className="promise__inner">
          <Reveal>
            <h2>Built for property owners who refuse shortcuts.</h2>
          </Reveal>
          <Reveal delay={120}>
            <p>
              For more than three decades, Roof Guys has delivered commercial
              roofing with structural expertise, accountable crews, and
              project delivery that protects operations—not just the roof.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="section__head">
              <p className="eyebrow">Capabilities</p>
              <h2>Commercial systems. Structural depth. Lasting protection.</h2>
              <p>
                From coatings and leak diagnostics to OSHPD healthcare work and
                historic clay tile restoration—every project is handled by our
                own trained professionals.
              </p>
            </div>
          </Reveal>
          <div className="service-grid">
            {services.slice(0, 6).map((service, i) => (
              <Reveal key={service.slug} delay={i * 70}>
                <ServiceLink service={service} />
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="cta-row" style={{ marginTop: "2.5rem" }}>
              <Link href="/services" className="btn">
                All Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <div className="split split--reverse">
            <Reveal>
              <div className="split__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images.structural}
                  alt="Structural commercial roof repair work"
                />
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="split__copy">
                <p className="eyebrow">Why Roof Guys</p>
                <h2>We correct what others walk away from.</h2>
                <p>
                  Businesses choose us for structural expertise, dedicated
                  in-house crews, and a proven commercial focus. We do more
                  than install new roofs—we retrofit trusses, correct sagging,
                  and restore integrity where ordinary roofers stop.
                </p>
                <ul className="split__list">
                  <li>No subcontractors — full accountability</li>
                  <li>GAF Certified Commercial Contractor</li>
                  <li>OSHPD-experienced healthcare delivery</li>
                  <li>Minimal disruption to daily operations</li>
                </ul>
                <div className="cta-row">
                  <Link href="/about" className="btn">
                    About the Company
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="section__head">
              <p className="eyebrow">Who We Serve</p>
              <h2>Trusted by owners who demand professional workmanship.</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="clients">
              {clients.map((client) => (
                <span key={client}>{client}</span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={140}>
            <div className="stats">
              <div>
                <strong>{site.years}</strong>
                <span>Years of commercial delivery</span>
              </div>
              <div>
                <strong>0</strong>
                <span>Subcontractors on our crews</span>
              </div>
              <div>
                <strong>CA</strong>
                <span>License #{site.license}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Reveal>
        <section className="cta-band">
          <h2>Protect the asset. Preserve operations.</h2>
          <p>
            Tell us about your property and we will outline a clear path—
            inspection, scope, and a schedule built around your building.
          </p>
          <div className="cta-row">
            <Link href="/contact" className="btn">
              Start a Project Conversation
            </Link>
            <a href={site.phoneHref} className="btn btn--ghost">
              Call {site.phone}
            </a>
          </div>
        </section>
      </Reveal>
    </>
  );
}
