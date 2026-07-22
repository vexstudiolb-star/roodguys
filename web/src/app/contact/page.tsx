import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { contactPageSchema, createMetadata } from "@/lib/seo";
import { images, site } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description:
    "Request a commercial roofing quote from Roof Guys in Sacramento. Call (916) 229-9900 or submit your project details for inspection and scope.",
  path: "/contact",
  image: images.leaks,
  imageAlt: "Commercial roof leak inspection and repair",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactPageSchema()} />
      <PageHero
        eyebrow="Contact"
        title="Tell us about the property."
        description="Share your building type, timeline, and current roof conditions. We will follow up with next steps for inspection and scope."
        image={images.leaks}
        imageAlt="Commercial roof inspection and repair"
        ctaHref={site.phoneHref}
        ctaLabel={`Call ${site.phone}`}
      />

      <section className="section">
        <div className="wrap contact-layout">
          <Reveal>
            <div className="contact-details">
              <div>
                <strong>Phone</strong>
                <a href={site.phoneHref}>{site.phone}</a>
              </div>
              <div>
                <strong>Email</strong>
                <a href={site.emailHref}>{site.email}</a>
              </div>
              <div>
                <strong>Office</strong>
                <p>{site.address}</p>
              </div>
              <div>
                <strong>License</strong>
                <p>CSLB #{site.license}</p>
              </div>
              <div>
                <strong>Service Area</strong>
                <p>{site.region}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
