import Link from "next/link";
import { nav, services, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div className="site-footer__brand">
          <p className="site-footer__name">{site.name}</p>
          <p className="site-footer__tag">{site.tagline}</p>
          <p className="site-footer__promise">
            No subcontractors. No shortcuts. In-house crews across{" "}
            {site.region}.
          </p>
        </div>

        <div className="site-footer__col">
          <p className="site-footer__label">Navigate</p>
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="site-footer__col">
          <p className="site-footer__label">Services</p>
          {services.slice(0, 5).map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              {service.title}
            </Link>
          ))}
        </div>

        <address className="site-footer__col">
          <p className="site-footer__label">Contact</p>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={site.emailHref}>{site.email}</a>
          <p>{site.address}</p>
          <p>License No. {site.license}</p>
        </address>
      </div>

      <div className="site-footer__bottom">
        <p>
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </p>
        <p>GAF Certified Commercial Contractor · CSLB #{site.license}</p>
      </div>
    </footer>
  );
}
