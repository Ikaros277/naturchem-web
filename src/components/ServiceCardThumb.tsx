import { getHeroImageConfig, getPageHeroTheme } from "@/lib/hero-images";
import { getAuthenticPhoto } from "@/lib/authentic-photos";

type Props = {
  href: string;
  alt: string;
  sizes?: string;
};

/** Ilustrační náhled služby v přehledové kartě /sluzby. */
export function ServiceCardThumb({ href, sizes = "(max-width: 359px) 80px, (max-width: 767px) 96px, (max-width: 1023px) calc((100vw - 96px) / 2), 280px" }: Props) {
  const theme = getPageHeroTheme(href);
  const { src, position = "center center" } = getHeroImageConfig(theme);
  const vector = src.endsWith(".svg");
  const photo = getAuthenticPhoto(theme);
  const base = photo ? `${photo.base}-card` : `/hero/service-cards-2026-10/${theme}`;

  return (
    <div className="article-card-thumb" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- Pre-encoded thumbnails avoid runtime image transformations. */}
      <img
        src={vector ? src : `${base}-320.webp`}
        srcSet={vector ? undefined : `${base}-320.webp 320w, ${base}-640.webp 640w`}
        alt=""
        width={640}
        height={360}
        sizes={sizes}
        className="article-card-thumb-img"
        loading="lazy"
        fetchPriority="low"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectPosition: photo?.cardPosition ?? position }}
      />
      <div className="article-card-thumb-overlay" />
    </div>
  );
}
