import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { breadcrumbSchema, createMetadata } from "@/lib/seo";
import { images, site } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "Learn about Roof Guys — 30+ years of commercial roofing in Sacramento and the Bay Area with in-house crews, GAF certification, and OSHPD healthcare experience. CSLB #625052.",
  path: "/about",
  image: images.coatings,
  imageAlt: "Roof Guys commercial roofing crew at work",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <PageHero
        eyebrow="About Roof Guys"
        title="Commercial craftsmanship with structural backbone."
        description="For more than 30 years we have protected offices, warehouses, retail centers, healthcare facilities, and senior living properties throughout Northern California and the Bay Area."
        image={images.coatings}
        imageAlt="Roof Guys commercial coating crew at work"
      />

      <section className="section">
        <div className="wrap">
          <div className="split">
            <Reveal>
              <div className="split__copy">
                <p className="eyebrow">Our Standard</p>
                <h2>No subcontractors. No diluted accountability.</h2>
                <p>
                  Every project is handled by our own trained professionals,
                  ensuring consistent quality, seamless communication, and a
                  single point of responsibility from inspection to closeout.
                </p>
                <p>
                  We bring structural capability most roofers will not address—
                  correcting sagging, retrofitting trusses, and restoring
                  integrity so the roof system performs for the long term.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="split__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images.healthcare}
                  alt="Healthcare facility commercial roofing"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <Reveal>
            <div className="section__head">
              <p className="eyebrow">Credentials</p>
              <h2>Licensed, certified, and built for demanding facilities.</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="stats">
              <div>
                <strong>#{site.license}</strong>
                <span>California contractor license</span>
              </div>
              <div>
                <strong>GAF</strong>
                <span>Certified Commercial Contractor</span>
              </div>
              <div>
                <strong>OSHPD</strong>
                <span>Healthcare project experience</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split split--reverse">
            <Reveal>
              <div className="split__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images.clayTile}
                  alt="Historic clay tile roof renovation"
                />
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="split__copy">
                <p className="eyebrow">Service Region</p>
                <h2>{site.region}</h2>
                <p>
                  From Sacramento headquarters to Bay Area commercial
                  portfolios, we coordinate with property managers, boards,
                  engineers, and facility teams to keep buildings sealed and
                  operations uninterrupted.
                </p>
                <p>
                  {site.address}
                  <br />
                  {site.phone}
                </p>
                <div className="cta-row">
                  <Link href="/contact" className="btn">
                    Work With Us
                  </Link>
                  <Link href="/services" className="btn btn--outline">
                    Explore Services
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
