import { clientOutcome } from "./customer-outcomes";
import type { Locale } from "@/lib/i18n/locales";
import type { Guidance } from "./results";

type Copy = [string,string,string];
const language = {cs:0,en:1,de:2} as const;

// Presentation only. The journey owns legal conditions, exceptions and routing.
function byKey(groups: [string,Copy][]) {
  const values = new Map<string,Copy>();
  for (const [ids,copy] of groups) for (const id of ids.split(" ")) values.set(id,copy);
  return values;
}
const scenario=byKey([
  ["eiaDva", ["Uveďte bod přílohy č. 1, kapacitu v jeho jednotkách a umístění záměru. Před zadáním oznámení si ujasněte, zda připadá v úvahu předložení dokumentace přímo podle § 6 odst. 3.", "Identify the Annex 1 item, capacity in its units and location. Before commissioning a notification, check whether direct submission of documentation under Section 6(3) is an option.", "Nennen Sie den Eintrag in Anlage 1, die Kapazität in dessen Einheit und den Standort. Klären Sie vor der Beauftragung, ob die Dokumentation direkt nach § 6 Abs. 3 vorgelegt werden kann."]],
  ["eiaMaly", ["Pro postup podle § 4 určete položku přílohy č. 1. Zakreslete hranici záměru do mapy chráněných území a ochranných pásem. U stanoviska k lokalitám Natura 2000 zjistěte, zda se vztahuje právě k této variantě. Chybějící stanovisko samo o sobě významný vliv nevylučuje.", "Identify the Annex 1 item for Section 4. Map the site against protected areas and buffer zones. Check that the Natura 2000 opinion covers this design. A missing opinion does not rule out significant effects.", "Bestimmen Sie den Eintrag in Anlage 1 für § 4. Tragen Sie das Vorhaben in eine Karte der Schutzgebiete und Schutzzonen ein. Prüfen Sie, ob die Natura-2000-Stellungnahme diese Variante erfasst. Eine fehlende Stellungnahme schließt erhebliche Auswirkungen nicht aus."]],
  ["kolaudaceNevim", ["Požádejte stavebníka nebo projektanta o podmínky užívání stavby a stanoviska. U každého požadavku označte prostor, požadovaný výsledek a provozní režim. Teprve podle toho vybírejte měření.", "Ask the developer or designer for the occupancy conditions and authority statements. Identify the room, required result and operating conditions before selecting tests.", "Bitten Sie Bauherrn oder Planer um Auflagen und Stellungnahmen. Klären Sie je Anforderung Raum, Nachweis und Betriebszustand vor der Messauswahl."]],
  ["diisoKurz-ano", ["Sepište používané výrobky, způsob aplikace a osoby, které s nimi pracují nebo na práci dohlížejí. Měření expozice školení nenahrazuje.", "List products, applications, users and supervisors. Exposure measurements cannot replace training.", "Erfassen Sie Produkte, Anwendung, Beschäftigte und Aufsichtspersonen. Expositionsmessungen ersetzen keine Schulung."]],
  ["konzultace", ["Začněte tím, co má být na konci hotové. Potřebujete předat doklad úřadu, navrhnout změnu nebo zjistit příčinu potíží? Níže si můžete vybrat další krok.", "Start with the outcome you need. Is it a document for an authority, a proposed change or finding the cause of a problem? Choose a next step below.", "Was wollen Sie erreichen? Geht es um einen Nachweis für eine Behörde, eine geplante Änderung oder die Ursache eines Problems? Wählen Sie unten den nächsten Schritt."]],
  ["prestavba", ["Vedle sebe si napište, co se změní u strojů, výkonu, směn a dopravy. Zvlášť označte zařízení, která nově poběží současně nebo v noci.", "Compare equipment, capacity, shifts and traffic before and after the change. Flag equipment that will newly run together or at night.", "Vergleichen Sie Maschinen, Leistung, Schichten und Verkehr vor und nach der Änderung. Markieren Sie Anlagen, die künftig gleichzeitig oder nachts laufen."]],
  ["prevzeti", ["K datu předání si ke každému zařízení poznamenejte provozovatele, poslední měření a nejbližší termín. U chybějících dokladů určete, kdo je dodá.", "For each installation, record the operator at handover, last measurement and next due date. Agree who will supply any missing records.", "Notieren Sie bei der Übergabe je Anlage den Betreiber, die letzte Messung und den nächsten Termin. Klären Sie, wer fehlende Unterlagen nachreicht."]],
  ["kontrolaCizp", ["Ve výzvě označte požadované doklady, zařízení, období a termín odpovědi. Chybějící protokol a chybějící hlášení se řeší jinak.", "Mark the requested records, equipment, period and response deadline. A missing measurement report calls for a different step than a missing filing.", "Markieren Sie die angeforderten Nachweise, Anlagen, den Zeitraum und die Antwortfrist. Ein fehlender Messbericht erfordert andere Schritte als eine fehlende Meldung."]],
  ["oprava", ["U opravy záleží na chybě a stavu původního podání. Hranice pro první řádné přiznání sama o opravě nerozhoduje.","Corrections depend on the error and the filing status, not just the original filing threshold.","Bei einer Berichtigung zählen der Fehler und der Status der Meldung. Die ursprüngliche Meldeschwelle entscheidet darüber nicht."]],
  ["bezPovoleni", ["Pokud zdroj už běží a oprávnění k provozu je nejasné, obraťte se bez odkladu na krajský úřad. Samotné měření ani podaná žádost povolení nenahradí.","If the installation is running and authorisation is uncertain, contact the regional authority immediately. Testing or applying does not replace a permit.","Läuft die Anlage bereits ohne geklärte Genehmigung, wenden Sie sich umgehend an die Regionalbehörde. Messung oder Antrag ersetzen keine Genehmigung."]],
  ["rozsahPovoleni provozniPodminky", ["Ke každému zařízení napište označení výduchu, palivo nebo surovinu a používané čištění spalin či odpadního plynu. Označte změny od poslední úpravy povolení.", "List each unit with its outlet, fuel or material and gas treatment. Mark changes since the last permit amendment.", "Ordnen Sie jeder Anlage Austritt, Brenn- oder Einsatzstoff und Abgasreinigung zu. Markieren Sie Änderungen seit der letzten Genehmigungsanpassung."]],
  ["mereni-posun", ["Při změně termínu se ruší původní ohlášení. Pro nový termín je potřeba samostatné hlášení.","Rescheduling requires cancelling the original notification and filing a new one.","Bei einer Verschiebung wird die ursprüngliche Meldung storniert und eine neue abgegeben."]],
  ["parametrZdroje", ["U každého stupně čištění uveďte typ zařízení, zachycovanou látku a dostupný záznam z provozu. Doplňte, které látky se na výduchu pravidelně měří.", "For each treatment stage, list the device, pollutant and available operating records. Include the pollutants regularly measured at the outlet.", "Nennen Sie je Reinigungsstufe Technik, abgeschiedene Stoffe und Betriebsaufzeichnungen. Ergänzen Sie die regelmäßig am Austritt gemessenen Stoffe."]],
  ["rizikovaDva", ["Zaměstnavatel vede evidenci rizikových prací podle § 40. Prohlídky řeší s poskytovatelem pracovnělékařských služeb. Při změně s vlivem na zařazení podává bezodkladně žádost orgánu ochrany veřejného zdraví.","Employers keep hazardous work records under Section 40, arrange medical checks with occupational health services and apply to the health authority without delay if changes affect classification.","Arbeitgeber führen Aufzeichnungen nach § 40, klären Vorsorgeuntersuchungen mit dem arbeitsmedizinischen Dienst und stellen bei einstufungsrelevanten Änderungen unverzüglich einen Antrag bei der Gesundheitsbehörde."]],
  ["natura", ["Při postupu podle § 6 odst. 4 prověříme, které varianty a souběhy pokrývá stanovisko. Posouzení Natura 2000 vyžaduje zvláštní autorizaci.","For Section 6(4), we review the options and cumulative impacts covered by the opinion. Natura 2000 assessment requires separate authorisation.","Für § 6 Abs. 4 prüfen wir erfasste Varianten und kumulative Wirkungen. Eine Natura-2000-Prüfung erfordert eine gesonderte Zulassung."]],
  ["diisoKurz-neznam", ["Pro posouzení podle položky 74 přílohy XVII REACH si vyžádejte od dodavatele potvrzení celkového obsahu diisokyanátů pro každou používanou složku včetně tužidla. Uveďte, zda výrobek stříkáte, nanášíte ručně nebo zahříváte.", "For entry 74 of REACH Annex XVII, ask the supplier to confirm the total diisocyanate concentration in each product, including the hardener. Specify spraying, manual application or heating.", "Lassen Sie sich für Eintrag 74 in Anhang XVII der REACH-Verordnung vom Lieferanten den Gesamtgehalt an Diisocyanaten für jede Komponente einschließlich Härter bestätigen. Nennen Sie Spritzen, Handauftrag oder Erhitzen."]],
  ["poplatek-neznamy obe-neznamy", ["Sečtěte poplatky za všechny zdroje v provozovně před snížením. Pokud máte jen výslednou částku, vyžádejte si rozpis výpočtu. Evidenci řešte samostatně.", "Add up the site fees before reductions. If you have only the net amount, ask for a breakdown. Check reporting separately.", "Addieren Sie die Beträge der Betriebsstätte vor Ermäßigungen. Fordern Sie bei einem Endbetrag die Berechnung an. Prüfen Sie die Jahresmeldung getrennt."]],
  ["rozptylZakon", ["Uveďte kód zdroje a druh řízení. U změny napište, jak se změní kapacita a emise. Bez těchto údajů nelze spolehlivě říct, zda studii potřebujete.", "Identify the source code and procedure. Describe changes in capacity and emissions before deciding whether a study is needed.", "Nennen Sie Quellencode und Verfahren. Beschreiben Sie Änderungen von Kapazität und Emissionen, bevor der Studienbedarf beurteilt wird."]],
  ["mereni-vysledky limitVyduchu", ["Ke každému výsledku doplňte výduch, látku, jednotku a vztažné podmínky. Pokud se liší například referenční obsah kyslíku, samotné srovnání čísel nestačí.", "Match each result to the outlet, pollutant, unit and reference conditions. Values based on different oxygen levels cannot be compared directly.", "Ordnen Sie jedem Wert Austrittsstelle, Stoff, Einheit und Bezugsbedingungen zu. Bei unterschiedlichem Bezugssauerstoff reichen die Zahlen allein nicht aus."]],
  ["teploVenkovniProtokol-nova teploVenkovniProtokol-kontrola teploVenkovniProtokol-rizika teploVenkovniProtokol-zmena", ["K výsledkům doplňte, kdy lidé pracují na slunci, ve stínu a uvnitř. Uveďte dobu a náročnost každé činnosti.", "Add time and workload for tasks in sunlight, shade and indoors.", "Ergänzen Sie Dauer und Schwere der Tätigkeiten in der Sonne, im Schatten und in Innenräumen."]],
]);
const headlines = byKey([
  ["eiaDva", ["U kategorie II rozlište zjišťovací řízení a přímé předložení dokumentace","Distinguish screening from direct submission for category II","Bei Kategorie II zwischen Vorprüfung und direkter Vorlage unterscheiden"]],
  ["zmenaZdroje", ["Uveďte, co se změní u zařízení a výduchů","Describe changes to the equipment and outlets","Beschreiben Sie Änderungen an Anlagen und Austritten"]],
  ["teploVenkovniProtokol", ["Rozlište měřené úseky a zbytek venkovní směny","Distinguish measured periods from the rest of the outdoor shift","Trennen Sie Messzeiten und übrige Arbeit im Freien"]],
  ["vysvetleniPrace", ["Přiřaďte výsledek ke konkrétní činnosti a době práce","Match each result to a task and duration","Ordnen Sie das Ergebnis einer Tätigkeit und Dauer zu"]],
  ["hlukOpatreni", ["Účinek opatření posuzujte za srovnatelného provozu","Assess the effect under comparable conditions","Bewerten Sie die Wirkung bei vergleichbarem Betrieb"]],
  ["priprava", ["Určete, mezi kterými řešeními se rozhodujete","Identify the alternatives under consideration","Benennen Sie die zur Wahl stehenden Lösungen"]],
  ["eiaNovy", ["Nejdřív upřesněte druh záměru a kapacitu pro příslušnou položku","Identify the activity and relevant capacity for the listed item","Klären Sie die Vorhabenart und die Kapazität für den jeweiligen Eintrag"]],
  ["eiaZmena", ["Samotná změna technologie ještě neurčuje rozsah EIA","A change of technology alone does not determine the EIA scope","Der Technologiewechsel allein bestimmt nicht den UVP-Umfang"]],
  ["uzemiAno", ["Podle zadané kapacity a umístění počítejte se zjišťovacím řízením","The stated capacity and location indicate screening","Die angegebene Kapazität und Lage sprechen für eine Vorprüfung"]],
  ["kolaudaceNevim", ["Bez podmínek stavby nelze určit seznam měření","The tests depend on your building approval conditions","Welche Messungen nötig sind, hängt von den Bauauflagen ab"]],
  ["novyZdroj neznamKod", ["K zařazení zdroje potřebujete znát činnost a projektovanou kapacitu","Classification requires the process and design capacity","Für die Einstufung zählen Tätigkeit und Auslegungskapazität"]],
  ["terminZdroje", ["Samotné datum protokolu k určení termínu nestačí","The report date alone cannot establish the next deadline","Das Berichtsdatum allein bestimmt den nächsten Termin nicht"]],
  ["limitVyduchu mereni-vysledky", ["Nejdřív přiřaďte látku a výduch ke správnému limitu","Match the pollutant and outlet to the applicable limit first","Ordnen Sie zuerst Stoff und Austritt dem passenden Grenzwert zu"]],
  ["parametrZdroje", ["Samotná přítomnost odlučovače o sledování nerozhoduje","An abatement device alone does not establish a monitoring duty","Die Abgasreinigung allein begründet noch keine Überwachungspflicht"]],
  ["rozptylZakon", ["Záleží na zdroji i na tom, o jaké povolení žádáte","The source and the type of application both matter","Quelle und Art des Genehmigungsantrags sind entscheidend"]],
  ["kategorieDva-chybi kategorieTri-chybi", ["Označte chybějící výsledky a zjistěte, kolik času zbývá","Identify missing results and check how much time is left","Fehlende Ergebnisse und verbleibende Zeit klären"]],
  ["diisoKurz-neznam", ["Bez údaje o celkovém obsahu diisokyanátů nelze školení vyloučit","Training cannot be ruled out without the total diisocyanate concentration","Ohne Gesamtgehalt an Diisocyanaten lässt sich eine Schulungspflicht nicht ausschließen"]],
  ["hlukNejasny", ["Než objednáte měření, zaznamenejte, kdy se zvuk opakuje","Note when the sound recurs before booking measurements","Notieren Sie vor einer Messung, wann das Geräusch wiederkehrt"]],
  ["kategorieSoubeh", ["U každé činnosti rozlište, které vlivy působí současně","Identify simultaneous exposures for each task","Ermitteln Sie für jede Tätigkeit die gleichzeitigen Belastungen"]],
  ["kontrolaCizp", ["Rozsah kontroly určete podle dokladů uvedených ve výzvě","Start with the records listed in the inspection request","Gehen Sie von den im Schreiben geforderten Unterlagen aus"]],
  ["prach", ["Při které práci vzniká prach?","Match the dust source to a task and material","Ordnen Sie die Staubquelle der Tätigkeit und dem Material zu"]],
  ["poplatek-neznamy", ["Bez výpočtu za celou provozovnu nelze vyloučit povinnost podat přiznání","The site-wide calculation is needed to rule out a fee return","Ohne Berechnung für den gesamten Standort bleibt die Erklärungspflicht offen"]],
  ["hlukPlan", ["U plánovaného provozu začněte výpočtem hluku","Start with a noise prediction for the proposed operation","Beginnen Sie beim geplanten Betrieb mit einer Schallprognose"]],
  ["ippcZmena", ["Popište dopad změny na celé povolené zařízení","Compare the changes with the scope of the integrated permit","Gleichen Sie die Änderung mit der integrierten Genehmigung ab"]],
  ["eiaMaly", ["Ověřte hranice území a stanovisko k lokalitám Natura 2000","Check the site boundaries and the Natura 2000 opinion","Prüfen Sie Gebietsgrenzen und Stellungnahme zu Natura 2000"]],
  ["teploBez teploTeplomer", ["K posouzení tepelné zátěže nestačí teplota vzduchu","Air temperature alone cannot establish heat stress","Die Lufttemperatur allein reicht zur Bewertung der Wärmebelastung nicht aus"]],
  ["protokolPrace", ["Rozlište, co úřad žádá a co už měření pokrývá","Compare the authority’s request with the scope already measured","Gleichen Sie die Anforderung mit dem bisherigen Messumfang ab"]],
]);

const practical = byKey([
  ["prach", ["Napište, kdy se práší a jak dlouho práce trvá. Uveďte materiál a jeho povrchovou úpravu. Doplňte, kdy pracujete s odsáváním.",
    "Note when dusty work happens and how long it takes. Include the material, surface finish and tasks that normally use extraction.",
    "Notieren Sie, wann und wie lange Staub entsteht. Nennen Sie Material, Oberflächenbehandlung und Arbeiten mit Absaugung."]],
  ["iso", ["Napište, s čím pracujete, jak směs nanášíte a kolik času zabere každý krok. Popište i odsávání.",
    "List the products, application method, time for each task and extraction in use.",
    "Notieren Sie Produkte, Art des Auftrags, Dauer der einzelnen Schritte und eingesetzte Absaugung."]],
  ["hlukPrace", ["Poznamenejte si, kolik času lidé tráví u každého stroje. Zahrňte i krátké hlučné práce a nárazy.",
    "Note time at each machine. Include short noisy tasks and impacts.",
    "Notieren Sie die Zeiten an jeder Maschine. Berücksichtigen Sie auch kurze laute Arbeiten und Schläge."]],
  ["teploVenku", ["Zapište, jak dlouho lidé pracují na slunci a ve stínu a jak namáhavá je jejich práce.",
    "Record how long people work in the sun and shade and how strenuous the work is.",
    "Notieren Sie Arbeitszeiten in Sonne und Schatten sowie die körperliche Anstrengung."]],
  ["svetlo", ["Na plánku ukažte, kde lidé pracují a na co potřebují vidět. Uveďte, zda potřebujete posoudit světlo ze svítidel, nebo denní světlo.",
    "Mark where people work and what they need to see. Specify whether the question concerns electric lighting or daylight.",
    "Markieren Sie, wo gearbeitet wird und was dort zu erkennen sein muss. Geben Sie an, ob es um Kunstlicht oder Tageslicht geht."]],
  ["kolaudaceHluk", ["Pošlete nám přesné znění podmínky úřadu. Zjistěte, kdy může zařízení běžet tak, jak úřad požaduje, případně i v noci.",
    "Share the exact condition and find out when equipment can run as requested, including at night if required.",
    "Senden Sie uns den Wortlaut der Auflage. Klären Sie, wann die Anlage wie gefordert laufen kann, gegebenenfalls auch nachts."]]
]);
const phase = byKey([
  ["nova", ["Popište jednu typickou směnu od začátku do konce.", "Describe a representative shift from start to finish.", "Beschreiben Sie eine typische Schicht vom Anfang bis zum Ende."]],
  ["zmena", ["Uveďte zvlášť stav před změnou a po ní.", "Describe conditions before and after the change separately.", "Beschreiben Sie die Situation vor und nach der Änderung getrennt."]],
  ["kontrola", ["Vycházejte ze skutečného průběhu směny v současném provozu.", "Use the shift as actually worked today.", "Gehen Sie vom aktuellen Schichtablauf aus."]],
  ["protokol", ["Vyznačte, které dnešní činnosti v protokolu chybí nebo trvají jinak dlouho.", "Flag current tasks missing from the report or performed for different durations.", "Markieren Sie im Bericht fehlende Tätigkeiten und abweichende Einsatzzeiten."]],
  ["rizika", ["Začněte činnostmi, při nichž ochranná opatření nemusí stačit.", "Start with tasks where protective measures may be insufficient.", "Beginnen Sie mit Tätigkeiten, bei denen der Schutz möglicherweise nicht ausreicht."]]
]);
const examples=byKey([
  ["ruce", ["U brusiče do hodnocení zahrneme dobu skutečného broušení. Část směny může zabrat příprava a kontrola dílů.","For a grinder we consider actual grinding time separately from preparation and inspection.","Beim Schleifen unterscheiden wir Schleifzeit, Vorbereitung und Kontrolle."]],
  ["telo", ["U řidiče vozíku se vibrace mohou měnit podle trasy, povrchu a zatížení vozíku.","Forklift vibration can vary by route, surface and load.","Bei Staplern können Fahrweg, Oberfläche und Last die Vibrationen verändern."]],
  ["posouzeni iso vypary", ["Z dostupných bezpečnostních listů a popisu práce vybereme látky, které se mohou uvolňovat například při míchání, stříkání nebo čištění.","We identify substances released during mixing, spraying or cleaning using the available safety data sheets and task description.","Anhand der Sicherheitsdatenblätter und Tätigkeiten identifizieren wir Stoffe, die beim Mischen, Spritzen oder Reinigen frei werden können."]],
  ["prach", ["Při broušení může složení prachu ovlivnit i nátěr na povrchu dílu.","A coating can affect the composition of grinding dust.","Eine Beschichtung kann die Zusammensetzung des Schleifstaubs beeinflussen."]],
  ["hlukPrace", ["Do hodnocení zahrneme i krátké hlučné operace, například čištění stlačeným vzduchem.","We include short noisy tasks such as cleaning with compressed air.","Wir berücksichtigen auch kurze laute Arbeiten wie die Reinigung mit Druckluft."]],
  ["teploBez teploTeplomer teploProtokol", ["U pece může zatížení obsluhy ovlivnit sálání i doba, po kterou pracovník u pece zůstává.","Radiant heat and time spent near a furnace affect the operator’s exposure.","Am Ofen beeinflussen Wärmestrahlung und Aufenthaltsdauer die Belastung."]],
]);
export function customerGuidance(locale:Locale,path:string[],result:Guidance):Guidance {
  const i=language[locale];
  const id=path.at(-1)??"";
  // "mereni-protokol" is an emissions filing, not a workplace exposure report.
  const [base, suffix] = id.split("-");
  const stage = base === "mereni" ? "" : suffix;
  const t=(cs:string,en:string,de:string)=>[cs,en,de][i];
  if (!result.service && !result.enquiry) {
    // Complaint routes and public authorities must not become sales prompts.
    if(id==="overeniEts") return {...result, offer:t("Nezávislé akreditované ověření EU ETS neposkytujeme. Můžeme připravit výpočet a podklady pro ověřovatele.","We do not provide independent accredited EU ETS verification. We can prepare calculations and records for the verifier.","Wir bieten keine unabhängige akkreditierte EU-ETS-Prüfung an. Wir können Berechnungen und Unterlagen für die Prüfstelle vorbereiten.")};
    if(id==="podPrahem")return {...result,action:t("Pro celý záměr mohou platit další položky přílohy č. 1. Změny stávajících záměrů i další povolení mají vlastní pravidla.","Other entries in Annex 1 may apply. Modifications and other permits follow separate rules.","Weitere Punkte der Anlage 1 können gelten. Änderungen und weitere Genehmigungen haben eigene Regeln.")};
    return result;
  }
  // Context was selected using the full route, including the trade and the authority.
  const context: [string,string][] = [...(result.context ?? [])];
  const example=examples.get(base)?.[i];
  if (!context.length && example)
    context.push([t("Příklad z provozu","Example","Praxisbeispiel"),example]);
  let rule=id==="otevreni"?t("Podmínky užívání haly vyplývají z povolení stavby. Zaměstnavatel řeší rizika jednotlivých profesí, provozovatel technologie její povolení a emise.","The permit sets conditions for use of the hall. The employer handles job risks and the operator handles permits and emissions.","Die Genehmigung regelt die Hallennutzung. Der Arbeitgeber verantwortet Arbeitsrisiken, der Betreiber Genehmigung und Emissionen."):result.rule;
  if (id === "eiaDva") rule = t(
    "U nového záměru kategorie II se při splnění podmínek o dalším posuzování běžně rozhoduje ve zjišťovacím řízení. Přímé předložení dokumentace místo oznámení podle § 6 odst. 3 nelze využít u přeshraničního posuzování podle § 11 ani při možném významném vlivu na lokality Natura 2000 podle stanoviska orgánu ochrany přírody.",
    "For qualifying new category II projects, screening normally determines whether further assessment is required. Direct submission under Section 6(3) is excluded for transboundary assessment under Section 11 or where the nature authority identifies potential significant effects on Natura 2000 sites.",
    "Bei neuen Vorhaben der Kategorie II entscheidet in der Regel die Vorprüfung über die weitere Prüfung. Die direkte Vorlage nach § 6 Abs. 3 ist bei grenzüberschreitender Prüfung nach § 11 sowie bei laut Naturschutzbehörde möglichen erheblichen Auswirkungen auf Natura-2000-Gebiete ausgeschlossen.");
  const phaseHint = phase.get(stage)?.[i];
  if (base === "teploVenku" && phaseHint) rule += " " + t(
    "Při hodnocení tepelné zátěže podle § 3b odst. 5 se zde proudění vzduchu ani relativní vlhkost nezohledňují.",
    "Under Section 3b(5), this assessment of outdoor heat stress does not take account of air movement or relative humidity.",
    "Bei dieser Beurteilung der Wärmebelastung nach § 3b Abs. 5 bleiben Luftbewegung und relative Luftfeuchtigkeit unberücksichtigt."
  );
  const step = scenario.get(id)?.[i] ?? practical.get(phaseHint ? base : id)?.[i] ?? result.action;
  const action = phaseHint ? phaseHint + " " + step : step;
  const docs=result.docs;
  let offer=result.offer;
  if (id === "eiaDva") offer=t("Prověříme zařazení a podle zvoleného postupu navrhneme rozsah oznámení nebo dokumentace a odborných příloh.", "We check classification and scope the notification or documentation and studies for the chosen procedure.", "Wir prüfen die Einstufung und klären den Umfang der Anzeige oder Dokumentation und der Fachbeiträge.");
  if(id==="natura") offer=t("Projdeme stanovisko a vysvětlíme návaznost samostatného posouzení na oznámení EIA.","We review the opinion and explain how the separate assessment fits into the EIA notification.","Wir prüfen die Stellungnahme und erläutern den Zusammenhang mit der UVP-Anzeige.");
  if(id==="jinyFaktor") offer=t("Upřesníme, které faktory změříme a kde bude potřeba specializované posouzení.","We clarify what we can measure and where specialist assessment is required.","Wir klären, was wir messen können und wann eine Fachbeurteilung erforderlich ist.");
  if(id==="diisoKurz-ano") offer=t("Podle způsobu práce upřesníme požadavky na školení a odbornost školitele. Pokud potřebujete posoudit expozici, navrhneme měření.","We clarify training and trainer requirements and can propose exposure measurements.","Wir klären die Anforderungen an Schulung und Qualifikation der Lehrkraft und schlagen bei Bedarf Expositionsmessungen vor.");
  const headline = headlines.get(id) ?? (phaseHint && stage !== "protokol" ? headlines.get(base) : undefined);
  const answer = stage === "overit"
    ? t("Samotné zkoušení stroje ještě neurčuje režim stavby", "Testing equipment alone does not establish trial use of the building", "Ein Maschinentest allein belegt keinen Probebetrieb des Gebäudes")
    : headline?.[i] ?? (stage === "protokol" || id === "teploProtokol-kontrola"
    ? t("Které části dnešní směny měření zachytilo?", "Which parts of the current shift were measured?", "Welche Teile der heutigen Schicht wurden erfasst?")
    : result.answer);
  return clientOutcome(locale, id, {...result,answer,action,rule,offer,docs,context});
}

export function resultLabels(locale: Locale, hasContact: boolean) {
  const i = language[locale];
  return {
    rule: ["Co pro Vás platí", "What applies to you", "Was für Sie gilt"][i],
    duties: ["Vaše povinnosti", "Your obligations", "Ihre Pflichten"][i],
    offer: (hasContact ? ["Co nám stačí pro začátek", "What to send us", "Was wir zuerst brauchen"] :
      ["Naše doporučení", "Our recommendation", "Unsere Empfehlung"])[i],
    docs: (hasContact ? ["Co pomůže při přípravě nabídky","Useful information for a quote","Hilfreiche Angaben für ein Angebot"] : ["Užitečné podklady","Useful information","Nützliche Hinweise"])[i]
  };
}

// Use the actual chosen condition, never a service inferred from the URL.
export function decisionBasis(path: string[], labels: string[], locale: Locale) {
  const id = path.at(-1) ?? "";
  const t = (cs: string, en: string, de: string) => locale === "cs" ? cs : locale === "en" ? en : de;
  if (!labels.length) return;
  if (id === "uzemiAno")
    return t("Nový záměr dosahuje alespoň 25 % limitu, ale nedosahuje 100 %. Leží ve zvláště chráněném území nebo jeho ochranném pásmu.",
      "A new project reaches at least 25% of the threshold but remains below it, in a specially protected area or its buffer zone.",
      "Das neue Vorhaben erreicht mindestens 25 % des Schwellenwerts, bleibt aber darunter und liegt in einem besonders geschützten Gebiet oder dessen Schutzzone.");
  if (/^(poplatek|obe)-(nizky|vysoky)$/.test(id))
    return t("Celá provozovna před snížením a nevyměřením", "Entire site before reductions and waivers", "Gesamte Betriebsstätte vor Ermäßigungen und Erlass") + " · " + labels.at(-1);
  if (/^(kategorieDva|kategorieTri|prvni)-bezny$/.test(id)) return labels.at(-2);
  if (/-(stavba|zkusebni)$/.test(id) || [
    "eiaJedna","eiaDva","eiaAno","eiaNe","diisoKurz-ne","diisoKurz-ano","chov",
    "mimoSeznam","spe26","mereni-posun","mereni-porucha","hlasy","hoste","kategorieNova-bezi"
  ].includes(id)) return id === "spe26" ? labels.at(-2) : labels.at(-1);
}
