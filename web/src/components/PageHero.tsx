import Link from "next/link";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  ctaHref?: string;
  ctaLabel?: string;
  image: string;
  imageAlt?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  ctaHref,
  ctaLabel,
  image,
  imageAlt = "",
}: Props) {
  return (
    <section className="page-hero">
      <div className="page-hero__media" aria-hidden={!imageAlt}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={imageAlt} />
        <div className="page-hero__veil" />
      </div>
      <div className="page-hero__content">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        {description ? <p className="lede">{description}</p> : null}
        {ctaHref && ctaLabel ? (
          <div className="cta-row">
            <Link href={ctaHref} className="btn">
              {ctaLabel}
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
