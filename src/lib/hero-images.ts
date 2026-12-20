import { getAuthenticPhoto } from "@/lib/authentic-photos";

export type HeroTheme = string;

export type HeroImageConfig = {
  src: string;
  /** AVIF varianta velkého obrázku, pokud je pro daný hero připravená. */
  avifSrc?: string;
  /** Menší varianta pro mobilní LCP (srcset / picture). */
  mobileSrc?: string;
  /** Úspornější AVIF varianta mobilního LCP; WebP zůstává jako fallback. */
  mobileAvifSrc?: string;
  /** Jiná fotka pro přehledovou sekci na stránce služby (ServiceContextPhoto). */
  contextSrc?: string;
  /** CSS object-position — kde má být fokus (např. "70% 30%", "center top"). Výchozí: "center center". */
  position?: string;
  contextPosition?: string;
};

/** Záložní kategorie (vždy definované). */
const heroFallbackImages: Record<string, HeroImageConfig> = {
  home: { src: "/hero/homepage-mereni.webp", position: "65% center" },
  emise: { src: "/hero/mereni-emisi.webp", position: "center 35%" },
  hluk: { src: "/hero/hluk-fallback.webp", position: "center 40%" },
  dokumentace: { src: "/hero/dokumentace-fallback.webp", position: "center 35%" }
};

function hero(slug: string, contextSlug?: string, position?: string): HeroImageConfig {
  const config: HeroImageConfig = { src: `/hero/${slug}.webp` };
  if (contextSlug) config.contextSrc = `/hero/${contextSlug}.webp`;
  if (position) config.position = position;
  return config;
}

const eiaHero = hero("eia", "eia-context");

/**
 * Per-slug přiřazení fotek. Klíč = bare slug (bez lomítek).
 */
const heroSlugImages: Record<string, HeroImageConfig> = {
  "homepage-mereni": {
    ...hero("homepage-mereni"),
    avifSrc: "/hero/homepage-mereni.avif",
    mobileSrc: "/hero/homepage-mereni-640.webp",
    mobileAvifSrc: "/hero/homepage-mereni-640.avif"
  },
  "homepage-studie": hero("homepage-studie"),
  "homepage-eia": hero("homepage-eia"),

  "mereni-emisi": hero("mereni-emisi", "mereni-emisi-context"),
  "mereni-pro-kolaudaci": { src: "/hero/generated-2026-10/kolaudace.webp" },
  "mereni-nove-haly": { src: "/hero/generated-2026-10/nova-hala.webp" },
  "poradna-skladovani-chemie": { src: "/hero/generated-2026-10/skladovani-chemie.webp" },
  "poradna-bezpecnostni-listy": { src: "/hero/generated-2026-10/bezpecnostni-listy-clanek.webp" },
  "poradna-kolaudace-haly": { src: "/hero/generated-2026-10/kolaudace-haly-clanek.webp" },
  "poradna-povoleni-zdroje": { src: "/hero/generated-2026-10/povoleni-zdroje-clanek.webp" },
  "mereni-hluku": hero("mereni-hluku", "mereni-hluku-context"),
  "mereni-vibraci": hero("mereni-vibraci"),
  "mereni-osvetleni": hero("mereni-osvetleni"),
  "mereni-mikroklimatu": hero("mereni-mikroklimatu"),
  "mereni-tepelna-chladova-zatez": hero("mereni-tepelna-chladova-zatez", undefined, "center 40%"),
  "mereni-diisokyanatu": hero("mereni-diisokyanatu", "mereni-diisokyanatu-context", "center 35%"),
  "pracovni-prostredi": hero("pracovni-prostredi", "pracovni-prostredi-context"),
  "chemicke-latky": hero("chemicke-latky", "chemicke-latky-context"),
  "bezpecnostni-listy": hero("bezpecnostni-listy"),
  "skoleni-chemicke-legislativy": hero("skoleni-chemicke-legislativy", "skoleni-chemicke-legislativy-context"),

  "hlukove-studie": hero("hlukove-studie", "hlukove-studie-context"),
  "rozptylove-studie": hero("rozptylove-studie", "rozptylove-studie-context"),
  "vypocty-osvetleni": { src: "/hero/vypocty-osvetleni.svg" },
  "modelove-vypocty": hero("modelove-vypocty", "modelove-vypocty-context"),
  "akusticke-posudky": hero("akusticke-posudky"),

  "eia-posudky-poradenstvi": hero("eia-posudky-poradenstvi", "eia-context"),
  "eia-oznameni-zameru": eiaHero,
  "zjistovaci-rizeni-eia": hero("zjistovaci-rizeni-eia", undefined, "center 35%"),

  "odborne-posudky": hero("odborne-posudky", "odborne-posudky-context"),
  "provozni-rady": hero("provozni-rady", "provozni-rady-context"),
  "ippc-integrovana-povoleni": hero("ippc-integrovana-povoleni"),
  "povoleni-provozu": hero("povoleni-provozu", undefined, "center 40%"),
  "technicke-prilohy": hero("technicke-prilohy", "technicke-prilohy-context"),
  "imisni-dopady": hero("imisni-dopady", "imisni-dopady-context", "center 35%"),
  "ispop": hero("ispop", "ispop-context"),
  "ghg-overovani": hero("ghg-overovani", "ghg-overovani-context"),

  sluzby: hero("sluzby"),
  reference: hero("reference"),
  "o-spolecnosti-naturchem": hero("o-spolecnosti-naturchem"),
  kontakt: hero("kontakt"),
  "akreditace-autorizace-dokumenty": hero("akreditace-autorizace-dokumenty"),
  "pristrojove-vybaveni": hero("pristrojove-vybaveni"),
  prodej: hero("pristrojove-vybaveni"),
  "prodej-pcf-elettronica": hero("pristrojove-vybaveni"),
  poradna: hero("poradna"),
  faq: hero("faq"),
  "typicke-zakazky": hero("typicke-zakazky"),
  "provozy-a-technologie": hero("provozy-a-technologie"),

  // Keep legacy theme keys usable, but never serve the former stock photographs.
  "poradna-air-quality": { src: "/hero/generated-2026-09/scitaci-pravidla.webp", position: "center 40%" },
  "poradna-laptop-forms": { src: "/hero/generated-2026-09/elektronicke-protokoly.webp" },
  "poradna-hvac-units": { src: "/hero/generated-2026-09/tepelna-cerpadla-clanek.webp" },
  "poradna-woodworking": { src: "/hero/generated-2026-09/drevozpracujici-clanek.webp" },
  "poradna-recycling": { src: "/hero/generated-2026-09/recyklace-clanek.webp" },
  "poradna-diesel-generator": { src: "/hero/generated-2026-09/dieselagregat-clanek.webp" },
  "poradna-automotive": { src: "/hero/generated-2026-09/automotive-clanek.webp" },
  "poradna-waste-landfill": { src: "/hero/generated-2026-09/skladka-clanek.webp" },
  "poradna-boiler-room": { src: "/hero/generated-2026-09/kotelna-clanek.webp" },
  "poradna-paint-spray": { src: "/hero/generated-2026-09/lakovna-clanek.webp" },
  "poradna-documents-desk": { src: "/hero/generated-2026-09/podklady-prumyslovy-provoz.webp" },
  "poradna-factory-aerial": { src: "/hero/generated-2026-09/minimalni-vzdalenost.webp", position: "center 30%" }
};

function resolveConfig(theme: string): HeroImageConfig {
  const photo = getAuthenticPhoto(theme);
  if (photo) return {
    src: photo.src, avifSrc: photo.avifSrc, mobileSrc: photo.mobileSrc,
    mobileAvifSrc: photo.mobileAvifSrc, position: photo.position
  };
  return heroSlugImages[theme] ?? heroFallbackImages[theme] ?? heroFallbackImages.dokumentace;
}

export function getHeroImageSrc(theme: string): string {
  return resolveConfig(theme).src;
}

/** Only registered themes, not every archived file in public/hero. */
export function getKnownHeroImageSources(): string[] {
  return [...new Set([...Object.keys(heroSlugImages), ...Object.keys(heroFallbackImages)]
    .map(theme => resolveConfig(theme).src))];
}

export function getHeroImageConfig(theme: string): HeroImageConfig {
  return resolveConfig(theme);
}

export function getHeroLcpSources(
  theme: string
): { src: string; avifSrc?: string; mobileSrc: string; mobileAvifSrc?: string } {
  const config = resolveConfig(theme);
  return {
    src: config.src,
    avifSrc: config.avifSrc,
    mobileSrc: config.mobileSrc ?? config.src,
    mobileAvifSrc: config.mobileAvifSrc
  };
}

export function getHeroContextImageConfig(theme: string): HeroImageConfig {
  const config = resolveConfig(theme);
  if (config.contextSrc) {
    return {
      src: config.contextSrc,
      position: config.contextPosition ?? config.position
    };
  }
  return config;
}

const emiseSlugs = new Set([
  "mereni-emisi",
  "pracovni-prostredi",
  "mereni-vibraci",
  "mereni-mikroklimatu",
  "mereni-tepelna-chladova-zatez",
  "mereni-diisokyanatu",
  "mereni-osvetleni",
  "chemicke-latky",
  "bezpecnostni-listy",
  "skoleni-chemicke-legislativy"
]);

const hlukSlugs = new Set([
  "mereni-hluku",
  "hlukove-studie",
  "akusticke-posudky",
  "imisni-dopady",
  "modelove-vypocty",
  "rozptylove-studie"
]);

const pageThemeMap: Record<string, string> = {
  "/": "home",
  "/provozy-a-technologie": "provozy-a-technologie",
  "/typicke-zakazky": "typicke-zakazky",
  "/reference": "reference",
  "/o-spolecnosti-naturchem": "o-spolecnosti-naturchem",
  "/proc-naturchem": "akreditace-autorizace-dokumenty",
  "/kontakt": "kontakt",
  "/akreditace-autorizace-dokumenty": "akreditace-autorizace-dokumenty",
  "/pristrojove-vybaveni": "pristrojove-vybaveni",
  "/prodej": "prodej",
  "/poradna": "poradna",
  "/faq": "faq",
  "/nastroje": "dokumentace",
  "/dotaznik-spokojenosti": "reference",
  "/sluzby": "sluzby",
  "/mereni-pro-kolaudaci": "mereni-pro-kolaudaci",
  "/mereni-nove-haly": "mereni-nove-haly"
};

function normalizePath(path: string): string {
  const bare = path.replace(/^\/|\/$/g, "");
  return bare ? `/${bare}` : "/";
}

export function getServiceHeroTheme(slug: string): HeroTheme {
  const bare = slug.replace(/^\/|\/$/g, "").split("/").pop() ?? slug;
  if (heroSlugImages[bare]) return bare;
  if (emiseSlugs.has(bare)) return "emise";
  if (hlukSlugs.has(bare)) return "hluk";
  return "dokumentace";
}

export function getPageHeroTheme(path: string): HeroTheme {
  const normalized = normalizePath(path);
  const mapped = pageThemeMap[normalized];
  if (mapped) return mapped;
  if (normalized.startsWith("/provozy-a-technologie/")) return "emise";
  if (normalized.startsWith("/typicke-zakazky/")) {
    const categorySlug = normalized.split("/").pop() ?? "";
    if (heroSlugImages[categorySlug]) return categorySlug;
    const categoryAliases: Record<string, string> = {
      "hygienicka-mereni": "pracovni-prostredi",
      eia: "eia-posudky-poradenstvi",
      dalsi: "ippc-integrovana-povoleni"
    };
    const alias = categoryAliases[categorySlug];
    if (alias && heroSlugImages[alias]) return alias;
    return "emise";
  }
  if (normalized.startsWith("/sluzby/")) return getServiceHeroTheme(normalized);
  if (normalized.startsWith("/prodej/")) {
    const brandSlug = normalized.split("/").filter(Boolean)[1];
    if (brandSlug && heroSlugImages[`prodej-${brandSlug}`]) return `prodej-${brandSlug}`;
    return "prodej";
  }
  return "dokumentace";
}
