import { archivedPractice } from "@/lib/archived-practice";
import { localizeHref } from "@/lib/i18n/navigation";
import { ServiceIcon } from "./ServiceIcon";
import styles from "./service-detail.module.css";

// Subject-specific examples, drawn from the same records as /reference/.
const casesByPage: Partial<Record<string, readonly (keyof typeof archivedPractice)[]>> = {
  "mereni-pro-kolaudaci": ["newsstand", "grocery"],
  "mereni-nove-haly": ["hallLighting", "productionLighting"],
  "mereni-pracovniho-prostredi-kategorizace-praci": ["forestry"],
  "sluzby/mereni-osvetleni": ["hallLighting", "productionLighting"],
  "sluzby/mereni-hluku": ["stationNoise"],
  "mereni-hluku-ceske-budejovice": ["forestry"],
  "sluzby/mereni-vibraci": ["forestry"],
  "sluzby/pracovni-prostredi": ["forestry"],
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
          return (
            <details key={item.id} data-practice-case={item.id}>
              <summary>
                <ServiceIcon href={"/" + target} variant="plain" size={26} />
                <span><small>{item.operationType}</small>{item.title}</span>
              </summary>
              <div>
                <p>{item.summary}</p>
                <p><strong>Výstup:</strong> {item.output}</p>
                {target !== slug && <a className={styles.textLink} href={localizeHref("/" + target, "cs")}>{item.contactService}</a>}
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}
