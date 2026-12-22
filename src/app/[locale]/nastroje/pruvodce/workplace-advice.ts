import type { Locale } from "@/lib/i18n/locales";
import type { Guidance } from "./results";

type Phrase = [string, string, string];
export const language = { cs: 0, en: 1, de: 2 } as const;
type Copy = Record<string, Phrase>;

// What the employer knows first-hand. Never ask them to choose a sampling
// method or infer the category from the name of a machine.
const examples: Copy = {
  hlukPrace: ["Uveďte i krátké hlučné práce, třeba vyfukování dílů stlačeným vzduchem. Kdo je dělá a kdo pracuje poblíž?", "Include brief noisy tasks such as cleaning parts with compressed air. Who does them and who works nearby?", "Erfassen Sie auch kurze laute Arbeiten wie das Abblasen von Teilen. Wer führt sie aus und wer arbeitet in der Nähe?"],
  ruce: ["U brusiče uveďte, jak dlouho skutečně brousí a kolik času zabere výměna kotoučů nebo příprava dílů.", "For a grinder, separate time spent grinding from changing discs or preparing parts.", "Geben Sie beim Schleifen die reine Schleifzeit getrennt vom Scheibenwechsel und der Vorbereitung der Teile an."],
  telo: ["U řidiče vozíku popište trasu, stav povrchu a dobu jízdy s nákladem i bez něj. Vyčleňte čekání na nakládku.", "For a forklift driver, describe the route, surface and time driving with and without a load. List waiting time separately.", "Beschreiben Sie beim Staplerfahren Strecke, Fahrbahn und Fahrzeiten mit und ohne Last. Geben Sie Wartezeiten getrennt an."],
  stanoviste: ["U lisu popište, kdy obsluha stojí na plošině a kdy kontroluje výrobky u vedlejšího stolu.", "For a press, note when the operator stands on the platform and when they inspect parts at a separate bench.", "Geben Sie an, wann die Bedienperson an der Presse auf der Plattform steht und wann sie Teile am Nachbartisch prüft."],
  oboji: ["Pokud stejný člověk řídí vozík a pracuje s bruskou, uveďte obě činnosti a čas, který každá zabere.", "If one person drives a forklift and uses a grinder, list both tasks and their duration.", "Wer Stapler fährt und schleift, übt zwei verschiedene Tätigkeiten aus. Geben Sie die Dauer jeweils getrennt an."],
  prach: ["Popište, co se řeže nebo brousí, jaký povrch má materiál a kdy běží odsávání. Připočtěte i úklid pracoviště.", "Describe what is cut or ground, its surface finish and when extraction runs. Include cleaning the work area.", "Was wird gesägt oder geschliffen? Beschreiben Sie die Oberfläche des Materials, die Absaugzeiten und die Reinigung des Arbeitsplatzes."],
  vypary: ["Uveďte názvy přípravků z obalů. Vedle samotné výroby popište také odmašťování a čištění nářadí.", "List the products by name as shown on the packaging. Include degreasing and cleaning tools as well as production.", "Übernehmen Sie die Produktnamen von der Verpackung. Berücksichtigen Sie auch das Entfetten und Reinigen der Werkzeuge."],
  iso: ["U dvousložkového laku přiložte dostupné bezpečnostní listy laku i tužidla. Kdo směs připravuje, kdo ji nanáší a kdo čistí pistoli?", "For a two-component coating, include available safety data sheets for the coating and hardener. Who mixes, applies and cleans the spray gun?", "Legen Sie bei Zweikomponentenlacken die vorhandenen Sicherheitsdatenblätter für Lack und Härter bei. Wer mischt, lackiert und reinigt die Spritzpistole?"],
  chlad: ["Uveďte, jak často lidé vstupují do chladírny nebo pracují venku, jak dlouho tam zůstávají a kde se mohou zahřát.", "Note how often people enter cold storage or work outside, how long they stay and where they can warm up.", "Wie oft und wie lange arbeiten Beschäftigte im Kühlraum oder im Freien? Wo können sie sich aufwärmen?"],
  teploBez: ["U pece popište, co lidé dělají přímo u zdroje tepla, jak často se střídají a kde tráví přestávky.", "For furnace work, describe the tasks near the heat source, rotation and where staff take breaks.", "Beschreiben Sie die Arbeiten direkt am Ofen, den Wechsel der Beschäftigten und die Pausenorte."],
  teploTeplomer: ["K naměřené teplotě připište místo, čas a práci, kterou tam lidé dělali. U pece uveďte i vzdálenost od horkého povrchu.", "Add the place, time and activity to the temperature reading. Near a furnace, note the distance to the hot surface.", "Ergänzen Sie zum Temperaturwert Ort, Uhrzeit und Tätigkeit. Geben Sie am Ofen auch den Abstand zur heißen Oberfläche an."],
  teploVenku: ["U venkovní práce popište fyzickou námahu, čas na přímém slunci a možnosti odpočinku ve stínu.", "Describe the physical effort outdoors, time in direct sun and opportunities to rest in the shade.", "Beschreiben Sie die körperliche Anstrengung im Freien, die Zeit in direkter Sonne und mögliche Pausen im Schatten."],
  teploVenkovniProtokol: ["Uveďte, zda se v době měření pracovalo na stejném místě, stejně dlouho a při podobné námaze. K posouzení celé práce patří i ostatní rizika.", "Was the work measured at the same place, for the same duration and at a similar workload? Include other risks in the overall assessment.", "Stimmen Ort, Dauer und körperliche Belastung mit der Messung überein? Berücksichtigen Sie auch die übrigen Risiken."],
  teploProtokol: ["Porovnejte popsanou směnu s prací u zdroje tepla, střídáním pracovníků a přestávkami. Zohledněte i ostatní rizika práce.", "Compare the shift in the report with work near the heat source, rotation and breaks. Include other workplace risks.", "Vergleichen Sie die beschriebene Schicht mit der Arbeit an der Wärmequelle, dem Personalwechsel und den Pausen. Beachten Sie auch andere Risiken."],
  stridani: ["Popište jednu směnu od nástupu do konce. Uveďte, kdy pracovník přechází mezi halou a venkovním prostorem a co tam dělá.", "Describe a shift from start to finish, including when staff move between the building and outdoors and what they do there.", "Beschreiben Sie eine ganze Schicht mit den Wechseln zwischen Halle und Freien und den jeweiligen Tätigkeiten."],
  posouzeni: ["Začněte konkrétní profesí. Vedle běžné výroby uveďte třeba čištění, údržbu nebo doplňování materiálu, pokud je pracovník provádí.", "Start with one job. Include cleaning, maintenance or replenishing material if the worker does these tasks.", "Beschreiben Sie eine konkrete Tätigkeit einschließlich Reinigung, Wartung oder Materialnachschub, falls diese dazugehören."],
  kategorieSoubeh: ["Při broušení může pracovník zároveň dýchat prach a být vystaven hluku i vibracím. V popisu směny vyznačte, kdy se tyto vlivy překrývají.", "Grinding can expose a worker to dust, noise and vibration at once. Note where these overlap in the shift.", "Beim Schleifen können Staub, Lärm und Vibrationen gleichzeitig auftreten. Vermerken Sie, wann sich diese Belastungen überschneiden."]
};

const headings: Copy = {
  nova: ["Zjistěte, do které kategorie nová práce patří", "Establish the category of the new job", "Klären Sie die Kategorie der neuen Tätigkeit"],
  zmena: ["Prověřte, zda se změnila kategorie práce", "Check whether the change affects the job category", "Prüfen Sie, ob sich die Einstufung ändert"],
  kontrola: ["Zkontrolujte hodnocení současného pracoviště", "Review the assessment of the current workplace", "Prüfen Sie die Beurteilung des heutigen Arbeitsplatzes"],
  protokol: ["Zjistěte, zda můžete použít stávající protokol", "Find out whether the existing report still applies", "Klären Sie, ob der vorhandene Bericht noch passt"],
  rizika: ["Prověřte, koho se riziko týká a jak pracovníky chráníte", "Check who is exposed and how they are protected", "Prüfen Sie, wer betroffen ist und wie Sie diese Personen schützen"]
};
const actions: Copy = {
  nova: ["Poznamenejte si, kdy lidé začali nebo začnou práci vykonávat. Zajistěte posouzení všech rizik, která při ní vznikají. Podle výsledku poznáte, zda máte práci oznámit hygieně, nebo podat žádost o zařazení.", "Record when the work starts or started. Arrange an assessment of all risks involved. The results determine whether you need to notify the public health authority or apply for classification.", "Halten Sie den tatsächlichen oder geplanten Arbeitsbeginn fest. Lassen Sie alle Risiken beurteilen. Das Ergebnis zeigt, ob Sie die Tätigkeit der Gesundheitsbehörde melden oder eine Einstufung beantragen müssen."],
  zmena: ["Zapište datum změny a porovnejte práci před ní a po ní. Pokud už původní hodnocení nevystihuje běžnou směnu, řešte jeho doplnění a dopad na zařazení hned.", "Record the date and compare the job before and after the change. If the assessment no longer covers a typical shift, address gaps and the effect on classification promptly.", "Halten Sie den Änderungstag fest und vergleichen Sie die Tätigkeit vorher und nachher. Deckt die Beurteilung eine übliche Schicht nicht mehr ab, klären Sie umgehend die Lücken und die Folgen für die Einstufung."],
  kontrola: ["Vyhledejte poslední hodnocení a případné rozhodnutí hygieny. S pracovníky projděte jednu běžnou směnu. Označte činnosti, které v podkladech chybí, a zkontrolujte termíny kontrol.", "Find the latest assessment and any decision from the public health authority. Review a typical shift with staff. Flag missing tasks and check review dates.", "Suchen Sie die letzte Beurteilung und gegebenenfalls den Bescheid der Gesundheitsbehörde heraus. Gehen Sie eine übliche Schicht mit den Beschäftigten durch. Markieren Sie fehlende Tätigkeiten und prüfen Sie die Prüftermine."],
  protokol: ["Než objednáte nové měření, najděte v protokolu popis práce a porovnejte ho s dnešním provozem. U rozdílů si poznamenejte, od kdy trvají. Pokud máte pochybnosti, pošlete nám příslušnou část bez osobních údajů.", "Before ordering new measurements, compare the job description in the report with current work. Note when any changes began. If in doubt, send us the relevant extract without personal data.", "Vergleichen Sie vor einer neuen Messung die Tätigkeitsbeschreibung im Bericht mit der heutigen Arbeit. Seit wann bestehen Abweichungen? Im Zweifel schicken Sie uns den betreffenden Auszug ohne personenbezogene Daten."],
  rizika: ["Projděte s obsluhou, při kterých úkonech potíže vznikají a koho se týkají. Zkontrolujte, jaká ochrana se skutečně používá a kde její účinek potřebujete ověřit.", "Ask staff which tasks expose them to the risk and who else is affected. Check what protection is actually used and where its effectiveness needs checking.", "Besprechen Sie mit den Beschäftigten, wann die Belastung auftritt und wer betroffen ist. Prüfen Sie, welche Schutzmaßnahmen tatsächlich genutzt werden und wo ihre Wirkung zu überprüfen ist."]
};

export function withWorkplaceExample(locale: Locale, result: Guidance): Guidance {
  const row = result.workplaceExample;
  // Keep the separate statutory qualification for outdoor heat.
  if (!row || !result.context?.[row.index] || row.factor === "teploVenku" || !Object.hasOwn(examples, row.factor)) return result;
  const context = [...result.context];
  context[row.index] = [context[row.index][0], examples[row.factor][language[locale]]];
  return { ...result, context };
}

export function workplace(locale: Locale, path: string[], result: Guidance): Guidance | undefined {
  const [factor, phase] = path.at(-1)!.split("-");
  if (!Object.hasOwn(examples, factor)) return;
  const i = language[locale];
  // Trial operation and uncertain exemptions have their own rules and advice.
  if (!Object.hasOwn(actions, phase)) return;
  const hasReport = factor === "teploProtokol" || factor === "teploVenkovniProtokol";
  const rule = factor === "teploVenku" ? result.rule + " " + result.action : result.rule;
  const example = examples[factor][i];
  return {
    ...result,
    answer: headings[phase][i],
    action: actions[phase][i],
    rule,
    context: [...(result.context ?? []), [
      (hasReport ? ["Co hledat ve výsledcích", "What to check in the report", "Worauf Sie im Bericht achten sollten"] :
        ["Příklad z provozu", "Example at work", "Beispiel aus dem Betrieb"])[i],
      example
    ]]
  };
}
