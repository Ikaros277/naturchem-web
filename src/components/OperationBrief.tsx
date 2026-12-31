import { archivedPractice } from "@/lib/archived-practice";
import { PreparationList } from "./PreparationList";
import styles from "./field-guide.module.css";

type Operation = [string, string, string, string, (keyof typeof archivedPractice)?];
const operations: Record<string, Operation> = {
  lakovny: ["Míchání a nanášení nátěru", "U lakýrníka rozdělte směnu na míchání, stříkání a čištění. U každé směsi označte použitou složku a odsávání.", "mereni-diisokyanatu", "Odběry u dvousložkových nátěrů", "diisocyanates"],
  kotelny: ["Provoz více kotlů", "Ke každému kotli přiřaďte jeho palivo, příkon, provozní hodiny a napojení na komín. Zvlášť označte záložní zdroj.", "mereni-emisi", "Měření na zdroji", "ispopMunicipal"],
  svarovny: ["Svářeč a brusič ve společné hale", "U svářeče oddělte svařování a přípravu materiálu. U brusiče uveďte i typ nářadí a čas, kdy jej drží v chodu.", "mereni-vibraci", "Vibrace u ručního nářadí"],
  sklarstvi: ["Práce u otevřené pece", "U obsluhy pece rozlište zakládání, odběr výrobků a kontrolu dál od zdroje tepla. U každé činnosti zapište její trvání.", "mereni-tepelna-chladova-zatez", "Tepelná zátěž obsluhy"],
  "odpady-recyklace": ["Drcení, třídění a expedice", "Počty jízd, dobu chodu drtiče a objem materiálu přiřaďte vždy ke stejné variantě kapacity areálu.", "rozptylove-studie", "Posouzení prašnosti v okolí", "recyclingDispersion"],
  "tepelna-cerpadla-vzt": ["Provoz jednotek v noci", "U každé jednotky zapište nastavení výkonu po setmění a možnost samostatného vypnutí. Připojte zákres nejbližších oken.", "hlukove-studie", "Výpočet pro plánovanou instalaci", "stationNoise"],
  "bioplyn-biometan": ["Kogenerace a čištění plynu", "Vyznačte běžný provoz jednotek a situaci při odstávce. Připojte polohu výduchů a trasu svozu vstupních materiálů.", "mereni-emisi", "Posouzení rozsahu měření emisí", "biomethaneNotice"],
  "zemedelske-provozy": ["Sezónní špička provozu", "Oddělte běžný den a období sklizně. Zapište chod sušárny, ventilátorů a počet příjezdů techniky ve dne a v noci.", "hlukove-studie", "Hluk technologií a dopravy", "farmNotice"],
  drevozpracujici: ["Od formátování k lepení", "U truhláře rozdělte směnu mezi řezání, broušení a nanášení lepidla. Popište místní odsávání a úklid usazeného prachu.", "pracovni-prostredi", "Plán měření pro jednotlivé profese", "chemicalReview"],
  automotive: ["Montáž a vizuální kontrola", "U výrobní linky označte místa montáže, finální kontroly povrchu a manipulace. Do výkresu doplňte výšku pracovních ploch.", "mereni-osvetleni", "Ověření osvětlení pracoviště", "productionLighting"]
};

export function OperationBrief({ slug, title, docs }: { slug: string; title: string; docs: string[] }) {
  const entry = operations[slug];
  if (!entry) return null;
  const [heading, example, target, label, key] = entry;
  const record = key && archivedPractice[key];
  return <div className="container">
    <section className={styles.guide} data-operation-brief={slug} data-service-placement="operation_guide">
      <h2>{heading}</h2>
      <p>{example}</p>
      <div className={styles.links}><a href={`/sluzby/${target}/#podklady`}>{label}</a></div>
      {record && <details>
        <summary>Naše realizace – {record.title}</summary>
        <p>{record.summary}</p><p><strong>Výstup zakázky</strong>{" "}{record.output}</p>
      </details>}
      <PreparationList title={title} items={docs} />
    </section>
  </div>;
}
