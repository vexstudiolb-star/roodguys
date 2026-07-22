import Link from "next/link";
import type { Service } from "@/lib/site";

type Props = {
  service: Service;
  index?: number;
};

export function ServiceLink({ service }: Props) {
  return (
    <Link href={`/services/${service.slug}`} className="service-link">
      <div className="service-link__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={service.image} alt={`${service.title} — Roof Guys`} />
      </div>
      <div className="service-link__body">
        <h3>{service.title}</h3>
        <p>{service.short}</p>
        <span className="text-link">Explore service</span>
      </div>
    </Link>
  );
}
