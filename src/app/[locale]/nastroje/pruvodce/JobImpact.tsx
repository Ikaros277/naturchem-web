import type { Locale } from "@/lib/i18n/locales";
import styles from "./guide.module.css";

export function JobImpact({ locale, path }: { locale: Locale; path: string[] }) {
  const id = path.at(-1) ?? "";
  if (/-(stavba|zkusebni|overit)$|^prvni-|^kategorieDva-|^rizikovaDva$|^ochrana$/.test(id)) return null;
  const hands = path.includes("ruce") || path.includes("oboji");
  const body = path.includes("telo") || path.includes("stanoviste") || path.includes("oboji");
  const vibration = hands || body;
  const temperature = id.startsWith("teploZmena-") || path.some(v => ["teploBez","teploTeplomer","teploVenku","teploProtokol","teploVenkovniProtokol","stridani","chlad","teploZmena"].includes(v));
  if (!vibration && !temperature && !id.startsWith("kategorieTri-")) return null;
  const t = (cs: string, en: string, de: string) => locale === "cs" ? cs : locale === "en" ? en : de;
  const Heading = locale === "cs" ? "h2" : "h3";
  return <section className={styles.impact}>
    {vibration && <>
      <Heading>{t("Co pro Vás znamenají čtyři kategorie vibrací", "What the four vibration categories mean", "Was die vier Vibrationskategorien bedeuten")}</Heading>
      <p>{t("Hodnotí se práce člověka během směny. I u stejného stroje může každý pracovník dosáhnout jiné zátěže podle délky a způsobu práce. Kategorii celé práce mohou ovlivnit i další faktory.",
        "The assessment covers a person’s shift. Two people using the same machine for different lengths of time may have different results. Other factors also affect the overall job category.",
        "Bewertet wird die Tätigkeit während der Schicht. Je nach Einsatzdauer kann dieselbe Maschine zu unterschiedlichen Ergebnissen führen. Auch andere Faktoren beeinflussen die Gesamteinstufung.")}</p>
      <dl>
        <dt>{t("1. kategorie", "Category 1", "Kategorie 1")}</dt>
        <dd>{t("Zátěž nesplňuje kritéria vyšších kategorií. Pokud celá práce spadá do první kategorie, běžné oznámení hygieně nepodáváte.", "Exposure does not meet the higher criteria. If the whole job is category 1, no ordinary notification is required.", "Die höheren Kriterien sind nicht erfüllt. Bei Gesamtkategorie 1 entfällt die reguläre Meldung.")}</dd>
        <dt>{t("2. kategorie", "Category 2", "Kategorie 2")}</dt>
        <dd>{t("Vibrace už jsou významné. Pokud jde celkově o běžnou druhou kategorii, práci zařadíte a oznámíte hygieně. Hygiena může rozhodnout, že jde o rizikovou práci.", "Vibration is significant. For ordinary category 2, you classify the job and notify the public health authority. It can designate the work as hazardous.", "Bei regulärer Kategorie 2 stufen Sie die Arbeit ein und melden sie der Gesundheitsbehörde. Diese kann sie als Risikoarbeit einstufen.")}</dd>
        <dt>{t("3. kategorie", "Category 3", "Kategorie 3")}</dt>
        <dd>{t("Zátěž dosahuje limitu nebo jej překračuje v pásmu třetí kategorie. Jde o rizikovou práci. Podejte žádost hygieně, řešte omezení vibrací a prověřte příspěvek na spoření na stáří.", "Exposure reaches the limit or exceeds it within category 3. Apply to the authority, reduce exposure and check pension contributions.", "Die Belastung erreicht den Grenzwert oder überschreitet ihn im Bereich der Kategorie 3. Stellen Sie den Antrag, senken Sie die Belastung und prüfen Sie die Vorsorgebeiträge.")}</dd>
        <dt>{t("4. kategorie", "Category 4", "Kategorie 4")}</dt>
        <dd>{t("Zátěž převyšuje i horní hranici třetí kategorie. Neodkládejte ochranná opatření. O zařazení rozhoduje hygiena na žádost. S mzdovou účtárnou řešte evidenci směn a zvýšené pojistné.", "Exposure is above the category 3 range. Act promptly to protect staff. Apply to the authority for classification. Review shift records and higher social insurance with payroll.", "Die Belastung liegt über Kategorie 3. Ergreifen Sie umgehend Schutzmaßnahmen und beantragen Sie die Einstufung. Klären Sie Schichtnachweise und erhöhte Sozialbeiträge mit der Lohnbuchhaltung.")}</dd>
      </dl>
      <details>
        <summary>{t("Jak číst hodnoty vibrací v protokolu", "Reading vibration levels in the report", "Schwingungswerte im Bericht lesen")}</summary>
        <p>{t("Pro běžnou osmihodinovou směnu použijte hladinu zrychlení přepočtenou na celou směnu. Jednorázová hodnota u stroje ani údaj o hluku k tomu nestačí.", "Use the vibration acceleration level normalised to a standard eight-hour shift. A single machine reading or a noise value is insufficient.", "Maßgeblich ist der auf acht Stunden bezogene Schwingungsbeschleunigungspegel. Einzelmesswerte an der Maschine oder Lärmwerte reichen nicht aus.")}</p>
        {hands && <p>{t("Ruce – druhá kategorie 118,0 až 127,9 dB, třetí 128 až 134 dB včetně, čtvrtá nad 134 dB.", "Hand-arm – category 2 at 118.0–127.9 dB, 3 at 128–134 dB inclusive, 4 above 134 dB.", "Hand-Arm – Kategorie 2 bei 118,0–127,9 dB, 3 bei 128 bis einschließlich 134 dB, 4 über 134 dB.")}</p>}
        {body && <p>{t("Celé tělo – druhá kategorie 104,0 až 113,9 dB, třetí 114 až 120 dB včetně, čtvrtá nad 120 dB.", "Whole body – category 2 at 104.0–113.9 dB, 3 at 114–120 dB inclusive, 4 above 120 dB.", "Ganzkörper – Kategorie 2 bei 104,0–113,9 dB, 3 bei 114 bis einschließlich 120 dB, 4 über 120 dB.")}</p>}
        <p>{t("Nižší průměr sám o sobě nepotvrzuje první kategorii. Rozhodovat může i krátký úkon se silnými vibracemi. Nepravidelná práce a nestandardní směny mají zvláštní pravidla.", "A lower average alone does not establish category 1. Short high exposures, intermittent work and non-standard shifts need a separate check.", "Ein niedrigerer Mittelwert allein belegt keine Kategorie 1. Kurze starke Belastungen, unregelmäßige Arbeit und abweichende Schichten sind gesondert zu prüfen.")}</p>
        <a lang="cs" href="https://e-sbirka.gov.cz/sb/2003/432#pril_1">{t("Kritéria vibrací v příloze 1, bodě 4", "Vibration criteria, Annex 1, item 4", "Kriterien, Anlage 1, Punkt 4")}</a>
      </details>
    </>}
    <Heading>{t("Kdy zaměstnanci přispíváte na spoření na stáří", "When pension savings contributions apply", "Wann ein Beitrag zur Altersvorsorge anfällt")}</Heading>
    <p>{t("Rozhoduje třetí kategorie pro konkrétní faktor", "Category 3 must apply to the specific factor", "Entscheidend ist Kategorie 3 für den einzelnen Faktor")}{" – "}
      {vibration ? t("zde vibrace", "here, vibration", "hier Vibrationen") : temperature ? t("zde zátěž teplem nebo chladem", "here, heat or cold stress", "hier Wärme- oder Kältebelastung") :
        t("vibrace, teplo, chlad nebo celkovou fyzickou zátěž při dynamické práci velkých svalových skupin", "vibration, heat, cold or dynamic physical workload involving large muscle groups", "Vibrationen, Hitze, Kälte oder dynamische körperliche Gesamtbelastung großer Muskelgruppen")}.
      {" "}{t("Samotná čtvrtá kategorie tento příspěvek nezakládá. Při souběhu posuďte i ostatní faktory.", "Category 4 alone does not trigger this payment. Check concurrent factors too.", "Kategorie 4 allein löst diesen Beitrag nicht aus. Prüfen Sie auch weitere Faktoren.")}</p>
    <p>{t("Před zahájením takové práce zaměstnance písemně informujte o právu a způsobu jeho uplatnění. Pokud právo uplatní a v měsíci odpracuje alespoň tři započtené rizikové směny, platíte 4 % z jeho měsíčního vyměřovacího základu pro sociální pojištění. Poprvé může jít o měsíc následující po uplatnění práva.", "Inform staff in writing before this work starts, including how to claim. Once claimed, at least three qualifying shifts in a month trigger a contribution of 4% of the employee’s monthly social insurance assessment base. The first eligible month is the month after the claim.", "Informieren Sie vor Arbeitsbeginn schriftlich über den Anspruch und seine Geltendmachung. Ab dem Folgemonat nach der Anmeldung zahlen Sie bei mindestens drei angerechneten Risikoschichten im Monat 4 % der monatlichen Sozialversicherungsbemessungsgrundlage.")}</p>
    <details>
      <summary>{t("Příklad výpočtu a postup pro mzdovou účtárnu", "Calculation example and payroll steps", "Rechenbeispiel und Ablauf für die Lohnbuchhaltung")}</summary>
      <p>{t("Při základu 40 000 Kč a splnění podmínek činí příspěvek 1 600 Kč za měsíc. Zaměstnanec Vám sdělí údaje pro platbu na penzijní připojištění se státním příspěvkem nebo doplňkové penzijní spoření.", "For a qualifying monthly base of CZK 40,000 the payment is CZK 1,600. Obtain payment details for an eligible Czech state-supported pension insurance or supplementary pension savings plan.", "Bei erfüllten Bedingungen und 40.000 CZK Bemessungsgrundlage zahlen Sie 1.600 CZK. Lassen Sie sich die Zahlungsdaten für die staatlich geförderte tschechische Rentenzusatzversicherung oder ergänzende Altersvorsorge geben.")}</p>
      <p>{t("Riziková práce musí zabrat více než polovinu směny. U jiné než osmihodinové směny se každá započatá hodina celé takové směny počítá jako osmina směny. Zaplaťte do konce následujícího měsíce, evidujte směny a platby. Do konce měsíce první platby vydejte zaměstnanci potvrzení.", "The qualifying work must take more than half the shift. For shifts other than eight hours, each started hour of the entire qualifying shift counts as one eighth. Pay by the end of the following month, record shifts and payments and issue confirmation by the end of the first payment month.", "Die Risikoarbeit muss mehr als die halbe Schicht ausmachen. Bei anderer Schichtdauer als acht Stunden zählt jede angefangene Stunde der ganzen qualifizierten Schicht als ein Achtel. Zahlen Sie bis Ende des Folgemonats, erfassen Sie Schichten und Zahlungen und bestätigen Sie die erste Zahlung bis Ende des Zahlungsmonats.")}</p>
    </details>
    <p><a lang="cs" href="https://e-sbirka.gov.cz/sb/2025/324">324/2025 Sb., § 2–7</a> · <a lang="cs" href="https://mf.gov.cz/cs/financni-trh/soukrome-penzijni-systemy/iii-pilir-doplnkove-penzijni-sporeni-a-p/povinny-prispevek-zamestnavatele-na-produkty-spore">{t("Příklady Ministerstva financí", "Ministry of Finance examples", "Beispiele des Finanzministeriums")}</a></p>
  </section>;
}
