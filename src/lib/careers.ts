import { company } from "@/lib/site";

export const careerPagePath = "/kariera";
export function careerNavLink(locale: "cs" | "en" | "de") {
  return { href: careerPagePath, label: { cs: "Kariéra", en: "Careers", de: "Karriere" }[locale] };
}
export const careerLocation = company.labAddress.city;
export const careerEmail = company.email;

export type CareerOpening = {
  id: string;
  title: string;
  jumpLabel: string;
  area: string;
  description: string;
  work: readonly string[];
  requirements: readonly string[];
  onboarding?: { heading: string; description: string; note: string };
};

/** Keep the field technician first. Confirm working conditions before publishing a new opening. */
export const careerOpenings: readonly CareerOpening[] = [
  {
    id: "merici-technik",
    title: "Měřicí technik / technička",
    jumpLabel: "Měřicí technik / technička",
    area: "Terénní měření",
    description: "Budete vyjíždět na měření do průmyslových provozů a zpracovávat výsledky do měřicích protokolů.",
    work: [
      "Měření emisí, hluku, vibrací a osvětlení u zákazníků.",
      "Práce s měřicími přístroji, vyhodnocování dat a příprava protokolů.",
      "Domluva se zákazníkem a spolupráce s kolegy při zakázce."
    ],
    requirements: [
      "Zájem o měřicí techniku a ochota vyjíždět do provozů.",
      "Pečlivost při práci s přístroji a při zpracování výsledků.",
      "Řidičský průkaz skupiny B je podmínkou. Přijímáme i absolventy bez praxe."
    ],
    onboarding: {
      heading: "Zaškolení s kolegou",
      description: "Na první měření budete jezdit s kolegou. Zaškolí Vás postupně při společných výjezdech.",
      note: "Možnost kratšího úvazku po domluvě"
    }
  },
  {
    id: "zivotni-prostredi",
    title: "Odborný pracovník / pracovnice pro studie",
    jumpLabel: "Práce na odborných studiích",
    area: "Studie a odborné podklady",
    description: "Budete připravovat odborné podklady pro průmyslové provozy a investory. Výstupy slouží při plánování provozu i jednání s úřady.",
    work: [
      "Příprava odborných studií, výpočtů a dokumentace k ochraně ovzduší.",
      "Práce s podklady pro rozptylové a hlukové studie.",
      "Komunikace se zákazníky a úřady při zpracování podkladů."
    ],
    requirements: [
      "Orientace v ochraně ovzduší a zájem o odborné výpočty.",
      "Pečlivá práce s technickými podklady, textem a čísly.",
      "Technické vzdělání a zkušenost se zpracováním studií jsou výhodou."
    ]
  }
];

export function careerApplicationHref(opening: CareerOpening, label = "Kariéra") {
  const subject = encodeURIComponent(`${label} NATURCHEM – ${opening.title}`);
  return `mailto:${careerEmail}?subject=${subject}`;
}
