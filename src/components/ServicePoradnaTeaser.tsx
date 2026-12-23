import cs from "../../public/search/poradna-listing-cs.json";
import en from "../../public/search/poradna-listing-en.json";
import de from "../../public/search/poradna-listing-de.json";
import type { Locale } from "@/lib/i18n/locales";
import { localizeHref } from "@/lib/i18n/navigation";

// Generated before dev/build; each list contains only published translations.
const published = { cs, en, de };
const labels = { cs: "K tématu", en: "Further reading", de: "Zum Thema" };
const examples: Record<string, string> = {
  "sluzby/mereni-emisi": "mereni-emisi",
  "sluzby/pracovni-prostredi": "hygienicka-mereni",
  "sluzby/rozptylove-studie": "rozptylove-studie",
  "sluzby/hlukove-studie": "hlukove-studie",
  "sluzby/odborne-posudky": "odborne-posudky",
  "sluzby/eia-oznameni-zameru": "eia",
  "sluzby/skoleni-chemicke-legislativy": "skoleni-chemicke-legislativy",
};
const exampleLabel = { cs: "Příklady zadání", en: "Example projects", de: "Auftragsbeispiele" };

// Use the reader's situation rather than the two most recent posts in a broad topic.
const reading: Record<string, readonly string[]> = {
  "sluzby/mereni-emisi": [
    "priprava-na-mereni-emisi",
    "merici-misto-na-vyduchu-nejcastejsi-chyby-ktere-zkomplikuji-mereni-emisi",
  ],
  "sluzby/pracovni-prostredi": [
    "vyzva-khs-mereni-pracovniho-prostredi",
    "mereni-chemickych-latek-v-pracovnim-ovzdusi-co-rozhoduje-o-rozsahu-mereni",
  ],
  "sluzby/mereni-hluku": [
    "hluk-na-pracovisti-a-hluk-do-okoli-rozdil-mereni",
    "hluk-z-tepelnych-cerpadel-a-vzt-jednotek-co-resit-pred-kolaudaci",
  ],
  "sluzby/rozptylove-studie": [
    "rozptylova-studie-kdy-je-povinna-a-jake-podklady-jsou-potreba",
    "co-poslat-pro-rychle-posouzeni-zameru",
  ],
  "sluzby/hlukove-studie": [
    "proc-nestaci-katalogovy-udaj-zarizeni-pro-hlukove-posouzeni",
    "jak-cist-hlukovou-studii-laeq-lafmax-chraneny-prostor-a-nejistota",
  ],
  "sluzby/odborne-posudky": [
    "kdy-muze-urad-pozadovat-odborny-posudek-i-u-zmeny-stavajiciho-zdroje",
    "odborny-posudek-podle-zakona-o-ochrane-ovzdusi-kdy-je-potreba-a-co-musi-obsahovat",
  ],
  "sluzby/provozni-rady": [
    "vyjmenovany-stacionarni-zdroj-povoleni-provozu",
    "scitaci-pravidla-u-zdroju-znecistovani-ovzdusi-proc-mohou-zmenit-povinnosti-provozovatele",
  ],
  "sluzby/ippc-integrovana-povoleni": [
    "zadost-ippc-integrovane-povoleni-prilohy",
    "zmena-integrovaneho-povoleni-ippc-podstatna-zmena",
  ],
  "sluzby/eia-oznameni-zameru": [
    "co-poslat-pro-rychle-posouzeni-zameru",
    "oznameni-zameru-eia-co-to-je-a-kdy-je-potreba",
  ],
  "sluzby/ispop": [
    "souhrnna-provozni-evidence-2026-co-musi-provozovatel-zkontrolovat-pred-odeslanim",
    "chyby-souhrnna-provozni-evidence",
  ],
  "sluzby/ghg-overovani": [
    "uhlikova-stopa-firmy-podklady-pro-odberatele",
    "eu-ets-ghg-kdy-sledovat-vykazovat-emise-sklenikovych-plynu",
  ],
  "sluzby/eia-posudky-poradenstvi": [
    "odborne-prilohy-eia-hluk-rozptyl-doprava",
  ],
  "sluzby/skoleni-chemicke-legislativy": [
    "skladovani-chemickych-latek-smesi-kontrola",
    "izokyanaty-ve-vyrobe-skoleni-bezpecnostni-listy-mereni-pracovniho-ovzdusi",
  ],
  "sluzby/bezpecnostni-listy": [
    "bezpecnostni-list-novy-vyrobek-podklady-revize",
    "skladovani-chemickych-latek-smesi-kontrola",
  ],
  "sluzby/chemicke-latky": [
    "skladovani-chemickych-latek-smesi-kontrola",
    "mereni-chemickych-latek-v-pracovnim-ovzdusi-co-rozhoduje-o-rozsahu-mereni",
  ],
  "sluzby/mereni-vibraci": [
    "mereni-vibraci-ridicu-vzv-priprava-smeny",
    "mereni-vibraci-pri-praci-ruce-cele-telo-kategorizace-praci",
  ],
  "sluzby/mereni-osvetleni": [
    "mereni-osvetleni-pracoviste-khs-kolaudace",
  ],
  "sluzby/mereni-mikroklimatu": [
    "tepelna-zatez-na-pracovisti-kdy-je-nutne-mereni-a-jak-se-stanovi-pripustna-doba-prace",
    "mereni-mikroklimatu-na-pracovisti-teplota-vlhkost-a-proudeni-vzduchu",
  ],
  "sluzby/mereni-tepelna-chladova-zatez": [
    "tepelna-zatez-na-pracovisti-kdy-je-nutne-mereni-a-jak-se-stanovi-pripustna-doba-prace",
    "chladova-zatez-na-pracovisti",
  ],
  "sluzby/mereni-diisokyanatu": [
    "diisokyanaty-expozicni-limity-duben-2026",
    "izokyanaty-ve-vyrobe-skoleni-bezpecnostni-listy-mereni-pracovniho-ovzdusi",
  ],
  "sluzby/akusticke-posudky": [
    "proc-nestaci-katalogovy-udaj-zarizeni-pro-hlukove-posouzeni",
  ],
  "sluzby/modelove-vypocty": [
    "emise-vs-imise-proc-provozovatel-resi-oboji",
    "rozptylova-studie-kdy-je-povinna-a-jake-podklady-jsou-potreba",
  ],
  "sluzby/imisni-dopady": [
    "skladka-a-odpadove-zarizeni-jake-environmentalni-podklady-se-obvykle-resi",
    "emise-vs-imise-proc-provozovatel-resi-oboji",
  ],
  "sluzby/povoleni-provozu": [
    "scitaci-pravidla-u-zdroju-znecistovani-ovzdusi-proc-mohou-zmenit-povinnosti-provozovatele",
    "vyjmenovany-stacionarni-zdroj-povoleni-provozu",
  ],
  "sluzby/zjistovaci-rizeni-eia": [
    "co-poslat-pro-rychle-posouzeni-zameru",
    "jes-a-eia-kdy-se-resi-jednotne-environmentalni-stanovisko-spolecne-s-eia",
  ],
  "sluzby/technicke-prilohy": [
    "odborne-prilohy-eia-hluk-rozptyl-doprava",
    "skladka-a-odpadove-zarizeni-jake-environmentalni-podklady-se-obvykle-resi",
  ],
  "mereni-emisi-kotelen": [
    "kotelna-a-plynovy-kotel-kdy-se-meri-emise-co-a-nox",
    "plynova-kotelna-03-50-mw-nox-co-mereni-povoleni",
  ],
  "mereni-emisi-lakoven": [
    "lakovna-emise-voc-provozni-rad-mereni-a-povoleni-provozu",
    "rocni-bilance-rozpoustedel-lakovna-podklady",
  ],
  "mereni-emisi-drevozpracujicich-provoze": [
    "drevozpracujici-provoz-prach-piliny-odsavani-hluk-a-povoleni-zdroje",
    "merici-misto-na-vyduchu-nejcastejsi-chyby-ktere-zkomplikuji-mereni-emisi",
  ],
  "mereni-hluku-tepelneho-cerpadla-vzt": [
    "hluk-z-tepelnych-cerpadel-a-vzt-jednotek-co-resit-pred-kolaudaci",
    "proc-nestaci-katalogovy-udaj-zarizeni-pro-hlukove-posouzeni",
  ],
  "mereni-pracovniho-prostredi-kategorizace-praci": [
    "kategorizace-praci-jake-mereni-je-potreba-jako-podklad",
    "prach-na-pracovisti-celkovy-prach-respirabilni-frakce-a-oxid-kremicity",
  ],
  "rozptylova-studie-povoleni": [
    "rozptylova-studie-kdy-je-povinna-a-jake-podklady-jsou-potreba",
    "deponie-materialu-v-arealu-povoleni-rozptylova-studie-odborny-posudek",
  ],
  "odborny-posudek-zdroj-znecistovani": [
    "kdy-muze-urad-pozadovat-odborny-posudek-i-u-zmeny-stavajiciho-zdroje",
  ],
  "mereni-prasnosti": [
    "prach-na-pracovisti-celkovy-prach-respirabilni-frakce-a-oxid-kremicity",
    "drevozpracujici-provoz-prach-piliny-odsavani-hluk-a-povoleni-zdroje",
  ],
  "podklady-pro-khs": [
    "vyzva-khs-mereni-pracovniho-prostredi",
    "kategorizace-praci-jake-mereni-je-potreba-jako-podklad",
  ],
  "mereni-pro-kolaudaci": [
    "kolaudace-vyrobni-haly-provozovny-khs-mereni",
    "mereni-osvetleni-pracoviste-khs-kolaudace",
  ],
  "mereni-hluku-ke-kolaudaci": [
    "hluk-z-tepelnych-cerpadel-a-vzt-jednotek-co-resit-pred-kolaudaci",
  ],
  "mereni-nove-haly": [
    "kolaudace-vyrobni-haly-provozovny-khs-mereni",
    "mereni-osvetleni-skladu-regaly-expedice",
  ],
};

type Props = { locale: Locale; serviceSlug: string; existing?: readonly { href: string }[] };

export function ServicePoradnaTeaser({ locale, serviceSlug, existing = [] }: Props) {
  const slugs = reading[serviceSlug];
  if (!slugs) return null;
  const links = new Set(existing.map(item => item.href.replace(/\/$/, "")));
  const articles = slugs.flatMap(slug => {
    const article = published[locale].find(item => item.slug === slug);
    if (!article || links.has(`/poradna/${slug}`) || links.has(article.href.replace(/\/$/, ""))) return [];
    return [article];
  });
  const example = examples[serviceSlug];
  if (!articles.length && !example) return null;
  return (
    <nav className="context-links" aria-label={labels[locale]} data-service-reading>
      {articles.map(article => (
        <a key={article.slug} href={article.href}>
          {article.title}
        </a>
      ))}
      {example && <a href={localizeHref(`/typicke-zakazky/${example}`, locale)}>{exampleLabel[locale]}</a>}
      {["sluzby/hlukove-studie", "sluzby/rozptylove-studie", "sluzby/pracovni-prostredi", "mereni-pro-kolaudaci"].includes(serviceSlug) && (
        <a href={localizeHref("/jihocesky-kraj", locale)}>
          {locale === "cs" ? "Měření a studie v jižních Čechách" : locale === "de" ? "Messungen und Studien in Südböhmen" : "Measurements and studies in South Bohemia"}
        </a>
      )}
    </nav>
  );
}
