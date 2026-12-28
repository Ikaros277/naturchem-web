import { getHeroImageConfig, getHeroLcpSources, type HeroTheme } from "@/lib/hero-images";
import { getAuthenticPhoto } from "@/lib/authentic-photos";

type Props = {
  theme: HeroTheme;
};

/**
 * Statický hero obrázek pro LCP — responzivní picture bez /_next/image v kritické cestě.
 */
export function HomeLcpPhoto({ theme }: Props) {
  const { src, avifSrc } = getHeroLcpSources(theme);
  const { position = "center center" } = getHeroImageConfig(theme);
  const photo = getAuthenticPhoto(theme);

  return (
    <picture>
      {/* On small screens the three illustrated choices replace the decorative photo. */}
      <source media="(max-width: 767px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" />
      {avifSrc ? <source srcSet={avifSrc} type="image/avif" /> : null}
      <img
        src={src}
        alt=""
        width={photo?.width ?? 1200}
        height={photo?.height ?? 800}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="hero-photo-img hero-photo-img--lcp"
        style={{ objectPosition: position }}
      />
    </picture>
  );
}
