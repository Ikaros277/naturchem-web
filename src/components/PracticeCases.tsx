import { archivedPractice } from "@/lib/archived-practice";
import { caseMeasurement } from "@/lib/case-measurement";
import { localizeHref } from "@/lib/i18n/navigation";
import { ServiceIcon } from "./ServiceIcon";
import styles from "./service-detail.module.css";

// Subject-specific examples, drawn from the same records as /reference/.
const casesByPage: Partial<Record<string, readonly (keyof typeof archivedPractice)[]>> = {
  "mereni-pro-kolaudaci": ["newsstand", "grocery"],
  "mereni-nove-haly": ["hallLighting", "productionLighting"],
  "mereni-pracovniho-prostredi-kategorizace-praci": ["forestry"],
  "sluzby/mereni-osvetleni": ["hallLighting", "productionLighting", "classroomLight"],
  "sluzby/mereni-mikroklimatu": ["foundryClimate"],
  "sluzby/mereni-emisi": ["blastingDust"],
  "mereni-emisi-lakoven": ["powderOutlets"],
  "mereni-emisi-kotelen": ["woodBoiler"],
  "sluzby/mereni-hluku": ["stationNoise", "heatStation"],
  "mereni-hluku-ceske-budejovice": ["forestry"],
  "sluzby/mereni-vibraci": ["forestry", "weldingTools"],
  "sluzby/pracovni-prostredi": ["forestry", "dustTasks", "weldingMetals"],
  "sluzby/ispop": ["ispopMunicipal"],
  "sluzby/ippc-integrovana-povoleni": ["ippcLandfill"],
  "mereni-hluku-tepelneho-cerpadla-vzt": ["heatPumpLoad", "stationNoise"],
  "sluzby/vypocty-osvetleni": ["daylightStudy"],
  "sluzby/bezpecnostni-listy": ["chemicalReview", "coatingSheets"],
  "sluzby/chemicke-latky": ["safetySheets", "coatingSheets"],
  "sluzby/eia-posudky-poradenstvi": ["eiaRecycling", "biomethaneNotice"],
  "sluzby/zjistovaci-rizeni-eia": ["eiaRecycling", "farmNotice"],
  "sluzby/odborne-posudky": ["dieselPermit"],
  "sluzby/technicke-prilohy": ["ippcBio"],
  "sluzby/skoleni-chemicke-legislativy": ["chemicalTraining"],
  "sluzby/akusticke-posudky": ["garageSound"],
  "sluzby/mereni-tepelna-chladova-zatez": ["heatWork"],
  "mereni-hluku-ke-kolaudaci": ["heatStation"],
  "mereni-prasnosti": ["dustTasks"],
  "mereni-tezkych-kovu-emise": ["weldingMetals"],
  "sluzby/provozni-rady": ["paintRules"],
  "mereni-emisi-bioplynovych-stanic": ["biogasEngine"],
  "mereni-emisi-susaren": ["ceramicDryer"],
  "mereni-emisi-drevozpracujicich-provoze": ["sawmillDust"],
  "sluzby/rozptylove-studie": ["earthworks"]
};

export function PracticeCases({ slug }: { slug: string }) {
  const cases = casesByPage[slug];
  if (!cases) return null;
  return (
    <section className={styles.practiceCases} aria-labelledby="practice-title">
      <h2 id="practice-title">{slug === "mereni-pro-kolaudaci" ? "Osvětlení prodejen před kolaudací" : cases.length === 1 ? "Příklad z praxe" : "Příklady z praxe"}</h2>
      <div className={styles.practiceGrid}>
        {cases.map(key => {
          const item = archivedPractice[key];
          const target = "sluzby/" + item.slug;
          const fieldInquiry = key === "forestry" && slug === "mereni-hluku-ceske-budejovice"
            ? caseMeasurement("hluk-vibrace-mobilni-cinnost", "cs")
            : undefined;
          return (
            <details key={item.id} data-practice-case={item.id} open={Boolean(fieldInquiry)}>
              <summary>
                <ServiceIcon href={"/" + target} variant="plain" size={26} />
                <span><small>{item.operationType}</small>{item.title}</span>
              </summary>
              <div>
                <p>{item.summary}</p>
                <p><strong>Výstup:</strong> {item.output}</p>
                {target !== slug && (
                  <div className={styles.practiceLinks}>
                    <a className={styles.textLink} href={localizeHref("/" + target, "cs")}>{item.contactService}</a>
                    {fieldInquiry && <a className={styles.textLink} href={localizeHref(fieldInquiry.href, "cs")}>{fieldInquiry.action}</a>}
                  </div>
                )}
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}
