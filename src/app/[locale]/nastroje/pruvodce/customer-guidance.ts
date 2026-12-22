import type { Locale } from "@/lib/i18n/locales";
import type { Guidance } from "./results";
import { workplace, language, withWorkplaceExample } from "./workplace-advice";
import { practiceNote } from "./practice-notes";
import type { GuideDocument } from "@/components/GuidePdf";
import { sources, sourceHref } from "./results";

// Paired headline and first step, in CS / EN / DE. Never replace the authority's
// conditions, legal rule, service routing or applicable references here.
type Lead = [string, string];
const leads: Record<string, [Lead, Lead, Lead]> = {
  "hlukObcan-vlastni": [
    ["Chcete doložit, kdy Vás hluk doma ruší", "Poznamenejte si, ve které místnosti je zvuk slyšet, jak často se opakuje a jak dlouho trvá. Pokud nemáte přístup k zařízení souseda, řekněte nám to rovnou. Předem s Vámi probereme, co lze u Vás doma zjistit."],
    ["Document when the noise affects you at home", "Note the room, frequency and duration. If you have no access to the neighbour’s equipment, tell us. We will discuss what can be established from your home before arranging a visit."],
    ["Halten Sie fest, wann der Lärm Sie zu Hause stört", "Notieren Sie Raum, Häufigkeit und Dauer. Teilen Sie uns mit, wenn Sie keinen Zugang zur Anlage des Nachbarn haben. Wir klären vorab, was sich bei Ihnen feststellen lässt."]
  ],
  "hlukFirma": [
    ["Zjistěte, co v době rušení běželo", "Požádejte sousedy o konkrétní den, čas a místo. Podívejte se do provozních záznamů, zda v tu dobu běžela výroba, větrání nebo nakládka. Případnou odstávku pro měření s Vámi domluvíme předem."],
    ["Find out what was running at the time", "Ask neighbours for a date, time and location. Check the records for production, ventilation and loading. We will discuss any shutdown for measurement with you in advance."],
    ["Klären Sie, was zum Zeitpunkt der Störung lief", "Fragen Sie nach Datum, Uhrzeit und Ort. Prüfen Sie die Aufzeichnungen zu Produktion, Lüftung und Verladung. Eine mögliche Abschaltung für die Messung stimmen wir vorab mit Ihnen ab."]
  ],
  "hlukOpatreni": [
    ["Potřebujete prokázat účinek úpravy?", "Napište, co jste změnili a kdy. Pokud máte původní protokol, přiložte ho. Jestli chybí, uveďte, komu chcete výsledek předložit a zda mu stačí doklad o dnešním stavu."],
    ["Do you need to show the effect of a change?", "Describe what changed and when. Attach any earlier report. If none exists, ask the recipient whether documenting the current situation will suffice."],
    ["Müssen Sie die Wirkung einer Maßnahme belegen?", "Beschreiben Sie die Änderung und das Datum. Legen Sie den früheren Bericht bei, falls vorhanden. Klären Sie andernfalls, ob dem Empfänger ein Nachweis des heutigen Zustands genügt."]
  ],
  "hlukDoklad": [
    ["Zjistěte, jaký provoz máte doložit", "K požadavku na protokol připište, kdy běží výroba, kdy přijíždějí auta a co zůstává zapnuté přes noc. Uveďte také, které domy jsou nejblíž. Termín vybereme podle toho, jaký provoz má protokol zachytit."],
    ["Check which operations you need to document", "Tell us when production runs, when trucks arrive, what stays on overnight and which homes are closest. We will agree a time that reflects the required conditions."],
    ["Klären Sie, welchen Betrieb Sie belegen sollen", "Wann läuft die Produktion, wann kommen Lkw und was bleibt nachts eingeschaltet? Nennen Sie die nächsten Wohnhäuser. Wir stimmen den Termin auf den geforderten Betrieb ab."]
  ],
  "akustika": [
    ["Popište, ve které místnosti zvuk vadí", "U fungujícího zařízení si poznamenejte, kdy zvuk začne a kdy ustane. U chystané instalace ukažte v půdorysu, kam má zařízení přijít a k čemu slouží sousední místnosti."],
    ["Identify the affected room", "For existing equipment, record when the noise starts and stops. For a planned installation, show the proposed location and use of adjacent rooms on the plan."],
    ["Benennen Sie den betroffenen Raum", "Bei bestehenden Anlagen notieren Sie Beginn und Ende des Geräuschs. Bei geplanten Anlagen markieren Sie den Standort und die Nutzung der Nachbarräume im Grundriss."]
  ],
  "svetlo": [
    ["Popište, při které práci lidé špatně vidí", "Ukažte nám, kde se například kontrolují drobné díly nebo čtou štítky. Poznamenejte si, zda potíže nastávají za denního světla, při zapnutých svítidlech nebo jen na určité směně."],
    ["Identify tasks where visibility is poor", "Show us where staff inspect small parts or read labels. Note whether problems occur in daylight, under electric lighting or only on a particular shift."],
    ["Bei welcher Arbeit ist die Sicht schlecht?", "Zeigen Sie uns, wo Beschäftigte Kleinteile prüfen oder Etiketten lesen. Treten Probleme bei Tageslicht, bei elektrischer Beleuchtung oder nur in einer Schicht auf?"]
  ],
  "klima": [
    ["Zjistěte, kde a kdy mají lidé potíže", "Pokud například u stolu táhne, poznamenejte si, na kterém místě pracovník sedí, kdy potíže začínají a jak v tu dobu běží větrání nebo topení. Podle toho s Vámi vybereme vhodný termín."],
    ["Find out where and when staff are affected", "For a draught at a desk, note where the person sits, when the problem starts and how heating or ventilation runs at that time. We will use this to agree a suitable visit."],
    ["Wo und wann treten Beschwerden auf?", "Bei Zugluft notieren Sie Sitzplatz, Uhrzeit und die Einstellung von Lüftung oder Heizung. Danach wählen wir mit Ihnen einen geeigneten Termin."]
  ],
  "jinyFaktor": [
    ["Začněte popisem práce, i když neznáte název rizika", "Popište jednu běžnou směnu. Které úkony se opakují, jak dlouho trvají a při čem mají lidé potíže? Pokud hygiena žádá posouzení konkrétního rizika, přiložte znění požadavku. Nejasný rozsah si s ní potvrďte."],
    ["Describe the job even if you cannot name the hazard", "Describe a normal shift, repeated tasks, duration and difficulties. Include any specific request from the health authority and clarify unclear requirements with it."],
    ["Beschreiben Sie die Arbeit, auch wenn Sie die Gefährdung nicht benennen können", "Schildern Sie eine übliche Schicht, wiederkehrende Aufgaben, Dauer und Beschwerden. Legen Sie eine etwaige Anforderung der Gesundheitsbehörde bei und klären Sie Unklarheiten mit ihr."]
  ],
  "kategorieJine": [
    ["Ověřte, kdo může posoudit fyzickou zátěž nebo pracovní polohu", "Popište, co pracovník zvedá, jak často úkon opakuje a jak dlouho zůstává v jedné poloze. Než objednáte měření, ověřte, zda má pracoviště pro požadované hodnocení příslušné oprávnění."],
    ["Check who can assess physical workload or posture", "Describe what the worker lifts, how often and how long a posture is maintained. Check the provider’s qualifications for that assessment before ordering."],
    ["Klären Sie, wer körperliche Belastung oder Haltung beurteilen darf", "Was hebt die Person, wie oft und wie lange bleibt sie in einer Haltung? Prüfen Sie vor der Beauftragung die Befugnis der Prüfstelle für diese Beurteilung."]
  ],
  "kolaudaceHluk": [
    ["Zjistěte, kdy bude možné doložit hluk u okolních domů", "Pošlete nám část rozhodnutí nebo stanoviska, která se týká hluku. Připište, kdy půjde spustit zařízení společně a co poběží v noci. Pokud technologie ještě není zapojená, ověřte si s úřadem, kdy můžete protokol dodat."],
    ["Check when you can document noise at nearby homes", "Send the noise condition, when equipment can run together and what will run overnight. If it is not connected yet, confirm the timing of the report with the authority."],
    ["Klären Sie, wann sich der Lärm an den Wohnhäusern belegen lässt", "Schicken Sie die Lärmauflage und nennen Sie gleichzeitige Betriebszeiten und Nachtbetrieb. Ist die Anlage noch nicht angeschlossen, klären Sie den Abgabetermin mit der Behörde."]
  ],
  "kolaudaceMereni": [
    ["Připravte podmínky kolaudace a termín prohlídky", "V povolení a stanoviscích označte požadované doklady. Ke každému prostoru připište, kdy bude přístupný a kdy tam bude fungovat osvětlení, větrání nebo výroba. Podle toho s Vámi naplánujeme návštěvu."],
    ["Collect the occupancy conditions and inspection date", "Mark the required documents in the permit and opinions. Tell us when rooms are accessible and lighting, ventilation or production will run. We will plan the visit accordingly."],
    ["Stellen Sie die Auflagen und den Abnahmetermin zusammen", "Markieren Sie die geforderten Nachweise. Wann sind die Räume zugänglich und Beleuchtung, Lüftung oder Produktion in Betrieb? Danach planen wir den Termin mit Ihnen."]
  ],
  "kolaudacePrace": [
    ["Zjistěte, které profese má protokol o hluku zahrnout", "Uveďte, kdo bude obsluhovat stroje, jak se zaměstnanci střídají a kdy poprvé poběží běžná výroba. Pokud bude při zkoušce fungovat jen část linky, upozorněte na to předem."],
    ["Check which jobs the noise report must cover", "Describe who operates each machine, how staff rotate and when normal production starts. Tell us if only part of the line will run during trials."],
    ["Klären Sie, welche Tätigkeiten der Lärmbericht erfassen soll", "Wer bedient welche Maschinen, wie wechseln sich die Beschäftigten ab und wann startet die normale Produktion? Weisen Sie vorab auf einen Teilbetrieb hin."]
  ],
  "kolaudaceKlima": [
    ["Ověřte, kdy bude možné změřit podmínky v místnostech", "Přiložte požadavek úřadu a půdorys. Uveďte, kde budou lidé pracovat a zda už funguje větrání a vytápění. Pokud část vybavení chybí, předem si s úřadem potvrďte, co můžete doložit nyní."],
    ["Check when indoor conditions can be measured", "Include the authority’s request and floor plan. Note where people will work and whether heating and ventilation are in service. If equipment is missing, confirm what the authority can accept now."],
    ["Klären Sie, wann das Raumklima gemessen werden kann", "Schicken Sie die Auflage und den Grundriss mit den Arbeitsplätzen. Laufen Lüftung und Heizung bereits? Fehlen noch Anlagen, klären Sie mit der Behörde, welche Nachweise jetzt möglich sind."]
  ],
  "hala": [
    ["Pohlídejte si termín kolaudace i nástup zaměstnanců", "Z povolení vypište doklady potřebné pro užívání haly. Zvlášť si poznamenejte, kdy nastoupí jednotlivé profese a kdy budou stroje v běžném provozu. Při prázdné hale část práce zaměstnanců nemusí jít posoudit."],
    ["Track occupancy approval and staff start dates separately", "List the documents needed for occupancy. Note when each job starts and machinery will run normally. An empty building may not allow assessment of actual work."],
    ["Beachten Sie Abnahmetermin und Arbeitsbeginn", "Listen Sie die Nachweise für die Nutzung auf. Wann beginnen die einzelnen Tätigkeiten und wann laufen die Maschinen regulär? In einer leeren Halle lässt sich die spätere Arbeit nur eingeschränkt beurteilen."]
  ],
  "novyZdroj": [
    ["Před spuštěním ověřte, zda potřebujete povolení", "Vyžádejte si od dodavatele technický list s plánovanou kapacitou. Přidejte seznam podobných zařízení v areálu a datum plánovaného spuštění. Projdeme s Vámi, která zařízení se posuzují společně a co potřebujete už při přípravě záměru."],
    ["Check whether you need a permit before starting up", "Ask the supplier for the design capacity. List similar equipment on site and your intended start date. We can check which units are assessed together and what you need at the planning stage."],
    ["Klären Sie vor der Inbetriebnahme die Genehmigungspflicht", "Fordern Sie beim Lieferanten die Auslegungsdaten an. Ergänzen Sie ähnliche Anlagen am Standort und den geplanten Starttermin. Wir prüfen, welche Anlagen gemeinsam zu betrachten sind und was für die Planung nötig ist."]
  ],
  "posudek": [
    ["Zkontrolujte, jaký dokument po Vás úřad chce", "Opište přesný název dokumentu ze zadání nebo nám pošlete příslušný odstavec. Odborný posudek hodnotí zdroj, rozptylová studie jeho vliv na okolí. Uveďte, co v provozu zůstává a co přibude."],
    ["Check which document the authority needs", "Copy the exact wording of the request. An expert opinion assesses the source; a dispersion study addresses its surroundings. Describe existing and proposed equipment."],
    ["Klären Sie, welchen Nachweis die Behörde verlangt", "Übernehmen Sie den genauen Wortlaut. Das Gutachten bewertet die Quelle, die Ausbreitungsstudie ihre Auswirkungen auf die Umgebung. Beschreiben Sie Bestand und Erweiterung."]
  ],
  "ippcNove": [
    ["Nechte prověřit, zda potřebujete integrované povolení", "Do přehledu zařízení uveďte, co se v každé části vyrábí, v jakém množství a za jakou dobu. Přiložte projektované kapacity včetně jednotek a popište, jak na sebe části výroby navazují."],
    ["Check whether an integrated permit is required", "List each process, its output and time period. Include design capacities with units and how the processes are connected."],
    ["Klären Sie, ob eine integrierte Genehmigung nötig ist", "Listen Sie für jeden Prozess Erzeugnis, Menge und Zeitraum auf. Ergänzen Sie die Auslegungskapazität mit Einheit und die Verknüpfungen der Prozesse."]
  ],
  "kovy": [
    ["Nechte si potvrdit, které kovy máte doložit", "Pošlete nám požadavek na měření a názvy materiálů, se kterými pracujete. Pokud jsou v zadání uvedené skupiny kovů nebo více výduchů, ponechte celý odstavec i s poznámkami k tabulce."],
    ["Confirm which metals you must report", "Send the measurement request and names of materials used. Include the whole table and notes if several outlets or groups of metals are listed."],
    ["Klären Sie, welche Metalle Sie nachweisen sollen", "Schicken Sie die Messanforderung und die Namen der verwendeten Materialien. Bei Metallgruppen oder mehreren Austritten legen Sie die ganze Tabelle mit Anmerkungen bei."]
  ],
  "kotel": [
    ["Připravte údaje o kotlích v provozu", "U každého kotle stačí pro první domluvu fotografie štítku a druh paliva. Napište, které kotle mohou topit současně, zda mají společný komín a jestli jste měnili palivo."],
    ["Identify the boilers in operation", "For an initial review, provide a photo of each rating plate and the fuel used. Which boilers can run together, do they share a stack and has the fuel changed?"],
    ["Stellen Sie die Angaben zu Ihren Kesseln zusammen", "Für das erste Gespräch genügen Fotos der Typenschilder und die Brennstoffarten. Welche Kessel laufen gleichzeitig, gibt es einen gemeinsamen Schornstein und wurde der Brennstoff gewechselt?"]
  ],
  "lakovna": [
    ["Popište, jak probíhá běžná zakázka v lakovně", "Uveďte, kdy lakujete, sušíte a čistíte zařízení a jaká ředidla používáte. Pokud nevíte, kam vede odsávání, přiložte dostupný plánek nebo fotografie. Rozsah měření s Vámi projdeme předem."],
    ["Describe a typical coating job", "Tell us when you coat, dry and clean equipment and which thinners you use. If the extraction route is unclear, include an available plan or photos. We will discuss the scope in advance."],
    ["Beschreiben Sie einen üblichen Lackierauftrag", "Wann lackieren, trocknen und reinigen Sie? Welche Verdünner verwenden Sie? Wenn der Verlauf der Absaugung unklar ist, helfen Pläne oder Fotos. Wir besprechen den Messumfang vorab."]
  ],
  "bioplyn": [
    ["Uveďte, které jednotky vyrábějí elektřinu a kdy", "Připravte označení motorů a obvyklé časy provozu. Připište, jestli jste od posledního měření měnili motor, palivo nebo čištění spalin."],
    ["Identify the units in use and their operating times", "List engine identifiers and usual running times. Note any changes to engines, fuel or exhaust treatment since the last measurement."],
    ["Welche Aggregate sind wann in Betrieb?", "Nennen Sie die Motoren und üblichen Laufzeiten. Vermerken Sie Änderungen an Motor, Brennstoff oder Abgasreinigung seit der letzten Messung."]
  ],
  "drevo": [
    ["Potřebujete doložit emise ven, nebo prašnost v hale?", "Přiložte zadání a popište, kdy současně řežete a brousíte. Pokud se část vzduchu z odsávání vrací do haly, uveďte to. Upřesníme, které měření odpovídá Vašemu zadání."],
    ["Do you need evidence of outdoor emissions or dust inside the workshop?", "Include the request and when cutting and sanding overlap. Tell us if extracted air returns to the workshop. We can then identify the relevant measurement."],
    ["Geht es um Emissionen nach außen oder Staub in der Halle?", "Schicken Sie die Anforderung und nennen Sie gleichzeitige Säge- und Schleifarbeiten. Wird Luft in die Halle zurückgeführt? Wir klären den passenden Messumfang."]
  ],
  "susarna": [
    ["Vyberte den, kdy bude sušárna běžně v provozu", "Popište, co sušíte, čím topíte a jak dlouho trvá jedna dávka. Připište, kdy se v průběhu sušení mění výkon nebo teplota. Časy měření s Vámi sladíme s výrobou."],
    ["Identify a normal day of dryer operation", "Describe the product, fuel and batch duration. When do power or temperature change? We will coordinate timing with production."],
    ["Nennen Sie einen üblichen Betriebstag des Trockners", "Was trocknen Sie, womit heizen Sie und wie lange dauert eine Charge? Wann ändern sich Leistung oder Temperatur? Wir stimmen die Messzeiten auf die Produktion ab."]
  ],
  "agregat": [
    ["Než objednáte měření, ověřte způsob používání agregátu", "Z provozního deníku vypište hodiny chodu a důvody spuštění. Rozlište výpadky sítě, pravidelné zkoušky a běžnou výrobu elektřiny. Podle těchto údajů prověříme postup pro Váš agregát."],
    ["Check how the generator is used before booking a measurement", "Use the log to list hours and reasons for starting. Separate outages, tests and regular generation so we can review the applicable procedure."],
    ["Prüfen Sie vor der Beauftragung die Nutzung des Aggregats", "Übernehmen Sie Betriebsstunden und Startgründe aus dem Betriebsbuch. Trennen Sie Netzausfälle, Tests und reguläre Stromerzeugung. Wir prüfen damit das Vorgehen."]
  ],
  "ostatni": [
    ["Začněte popisem výroby a důvodem měření", "Napište, co zpracováváte a kdy je linka v provozu. Pokud máte schéma odsávání, pošlete ho s požadavkem na měření. Nejasné propojení linek s Vámi projdeme."],
    ["Describe the process and why you need measurements", "What do you process and when does the line run? Include an extraction diagram if available and the measurement request. We will clarify any shared systems with you."],
    ["Beschreiben Sie die Produktion und den Anlass der Messung", "Was verarbeiten Sie und wann läuft die Anlage? Schicken Sie die Messanforderung und, falls vorhanden, einen Plan der Absaugung. Wir klären offene Fragen zur Verbindung der Linien."]
  ],
  "provozniPodminky": [
    ["Sestavte si přehled termínů a záznamů pro svůj zdroj", "Připravte poslední znění povolení včetně změn. U každého zařízení si označte, kdy jste naposledy měřili a co se od té doby změnilo. Chybějící údaje s námi můžete projít podle rozhodnutí a protokolů."],
    ["List the dates and records for your source", "Gather the permit and amendments. For each unit, note the last measurement date and any changes since then. We can review gaps against the permit and reports."],
    ["Stellen Sie Termine und Nachweise je Quelle zusammen", "Legen Sie die Genehmigung mit Änderungen bereit. Vermerken Sie pro Anlage das letzte Messdatum und spätere Änderungen. Wir klären Lücken anhand von Bescheid und Messberichten."]
  ],
  "prestavba": [
    ["Připravte přehled změn ve výrobě", "Do plánku zakreslete nové stroje, pracoviště, výduchy a dopravu. Připište, co poběží současně nebo v noci. Prověřte zvlášť vliv na sousedy, povolení zdrojů, podmínky zaměstnanců a případné dopady na EIA."],
    ["List the changes to production", "Mark new equipment, workstations, outlets and traffic on a plan. Record simultaneous and night operations. Check effects on neighbours, permits, working conditions and EIA separately."],
    ["Erfassen Sie die Änderungen in der Produktion", "Markieren Sie neue Maschinen, Arbeitsplätze, Austritte und Verkehr. Was läuft gleichzeitig oder nachts? Prüfen Sie die Folgen für Nachbarn, Genehmigungen, Beschäftigte und UVP getrennt."]
  ],
  "kategorieNova-bezny": [
    ["Zjistěte, kdy zaměstnanci poprvé práci vykonávali", "Zeptejte se vedoucího směny a projděte rozpis práce nebo výrobní záznamy. Pokud práce už běží, řešte zároveň její hodnocení. Při nejasném termínu podání kontaktujte krajskou hygienickou stanici."],
    ["Find out when staff first did the job", "Check shift rosters or production records with the supervisor. If work has begun, arrange an assessment in parallel. Ask the regional public health authority if the filing date is unclear."],
    ["Ermitteln Sie den ersten tatsächlichen Arbeitstag", "Prüfen Sie Dienstpläne oder Produktionsunterlagen mit der Schichtleitung. Läuft die Arbeit schon, veranlassen Sie parallel die Beurteilung. Klären Sie unklare Fristen mit der regionalen Gesundheitsbehörde."]
  ],
  "kategorieNova-bezi": [
    ["Zkontrolujte lhůtu od první směny", "Zjistěte datum, kdy zaměstnanci práci začali vykonávat. Zajistěte posouzení celé práce. Ve slévárně může stejný pracovník obsluhovat pec, odlévat i čistit odlitky. Pokud lhůta už uplynula, řešte podání bez odkladu s hygienickou stanicí."],
    ["Check the deadline from the first shift", "Establish the actual start date and arrange an assessment of the whole job. A foundry worker may tend a furnace, cast and clean parts. If the deadline has passed, contact the public health authority immediately about filing."],
    ["Prüfen Sie die Frist ab der ersten Schicht", "Ermitteln Sie den tatsächlichen Arbeitsbeginn und lassen Sie die gesamte Tätigkeit beurteilen. In einer Gießerei kann dieselbe Person den Ofen bedienen, gießen und Gussteile putzen. Bei Fristüberschreitung klären Sie die Einreichung unverzüglich mit der Gesundheitsbehörde."]
  ],
  "kategorieNova-priprava": [
    ["Připravte hodnocení před první směnou", "S vedoucím provozu projděte plánovanou práci od přípravy po úklid. U pájení desek uveďte i případné čištění a odsávání. Domluvte, kdy už bude možné posoudit směnu při běžné výrobě."],
    ["Prepare for the assessment before the first shift", "Review the job with the supervisor from setup to cleanup. For soldering boards, include cleaning and extraction where relevant. Agree when a normal production shift can be assessed."],
    ["Bereiten Sie die Beurteilung vor der ersten Schicht vor", "Besprechen Sie mit der Betriebsleitung alle Schritte bis zur Reinigung. Beim Löten von Platinen gehören gegebenenfalls Reinigung und Absaugung dazu. Klären Sie, wann eine übliche Schicht beurteilt werden kann."]
  ],
  "vysvetleniHluk": [
    ["Zjistěte, zda protokol odpovídá tomu, co Vás ruší", "Označte místo a čas, na které se ptáte. Pokud Vás například v noci budí ventilátor, zeptejte se zpracovatele: „Běžel při měření i v noci a co jste zjistili u našeho okna?“"],
    ["Check whether the report covers the disturbance", "Identify the place and time. If a fan wakes you at night, ask the author whether it ran during the night measurement and what they found at your window."],
    ["Erfasst der Bericht die Störung?", "Benennen Sie Ort und Zeit. Weckt Sie nachts ein Lüfter, fragen Sie die Prüfstelle, ob er bei der Nachtmessung lief und welches Ergebnis am Fenster vorlag."]
  ],
  "rozptylZadani": [
    ["Uveďte, k jakému rozhodnutí studii potřebujete", "Pošlete nám požadavek úřadu, pokud ho máte, a výkres s umístěním záměru. Popište, co v areálu už funguje a co plánujete změnit. U dosud nevybraného zařízení označte, které údaje jsou předběžné."],
    ["Specify what decision the study will support", "Send the site plan and any request from the authority. Describe existing operations and planned changes. Identify provisional data if equipment has yet to be selected."],
    ["Wofür benötigen Sie die Ausbreitungsstudie?", "Schicken Sie den Lageplan und eine etwaige behördliche Anforderung. Beschreiben Sie Bestand und Änderungen. Kennzeichnen Sie vorläufige Angaben zu noch nicht ausgewählten Anlagen."]
  ],
  "svetloNavrh": [
    ["Ujasněte si, které místo má výpočet prověřit", "Pošlete půdorys a označte, kde budou lidé pracovat a co tam budou dělat. Uveďte, zda teprve vybíráte svítidla, přesouváte regály nebo řešíte přístup denního světla."],
    ["Identify the area to check in the calculation", "Send a floor plan showing where people will work and their tasks. Are you choosing lighting, moving shelving or checking daylight?"],
    ["Welchen Bereich soll die Berechnung klären?", "Schicken Sie einen Grundriss mit den Arbeitsplätzen und Tätigkeiten. Wählen Sie Leuchten aus, versetzen Sie Regale oder geht es um Tageslicht?"]
  ],
  "kolaudaceSvetlo": [
    ["Zkontrolujte, co máte doložit po montáži svítidel", "Připravte projekt a případný požadavek úřadu. Poznamenejte si, kde se změnilo osvětlení nebo přibyly stroje a regály. Uveďte, kdy budou pracoviště připravená k ověření skutečného osvětlení."],
    ["Check what evidence is needed after installation", "Collect the design and any request from the authority. Mark changes to lights, machinery and shelving. When will the work areas be ready to check the installed lighting?"],
    ["Klären Sie die Nachweise nach der Montage", "Legen Sie Planung und etwaige Auflagen bereit. Vermerken Sie Änderungen bei Leuchten, Maschinen und Regalen. Wann lässt sich die tatsächliche Beleuchtung am Arbeitsplatz prüfen?"]
  ]
};

function firstStep(locale: Locale, path: string[], result: Guidance): Guidance {
  const id = path.at(-1);
  if (!id) return result;
  const job = workplace(locale, path, result);
  if (job) return job;
  const i = language[locale];
  if (id === "otevreni") return { ...result, rule: [
    "U stavebníka ověřte podmínky užívání haly. Zaměstnavatel řeší rizika jednotlivých profesí, provozovatel technologie její povolení a emise.",
    "Check the conditions for occupancy with the developer. The employer handles job risks and the plant operator handles operating permits and emissions.",
    "Klären Sie die Nutzungsauflagen mit dem Bauherrn. Der Arbeitgeber prüft die Risiken der Tätigkeiten, der Anlagenbetreiber die Betriebsgenehmigung und die Emissionen."
  ][i] };
  if (id === "overeniEts") return { ...result, offer: [
    "Nezávislé akreditované ověření EU ETS neposkytujeme. Můžeme Vám připravit výpočet a zkontrolovat podklady pro ověřovatele.",
    "We do not provide independent accredited EU ETS verification. We can prepare the calculation and check the records for your verifier.",
    "Wir bieten keine unabhängige akkreditierte EU-ETS-Prüfung an. Wir können die Berechnung erstellen und die Unterlagen für Ihre Prüfstelle durchsehen."
  ][i] };
  if (id === "terminZdroje") return { ...result, answer: [
    "Zjistěte, kdy máte zajistit další měření emisí",
    "Check when the next emissions measurement is due",
    "Klären Sie den nächsten Termin für die Emissionsmessung"
  ][i] };
  // Respect more specific answers already chosen in context.ts.
  if ((path.includes("provozovna") && id === "hlukObcan-vlastni") ||
      (path.includes("technika") && id === "hlukFirma") ||
      (path.includes("vyzva") && id === "rozptylZadani") ||
      (path.includes("vysledekPrace") && id.startsWith("kategorieNova-"))) return result;
  const lead = leads[id]?.[language[locale]];
  return lead ? { ...result, answer: lead[0], action: lead[1] } : result;
}

export function customerGuidance(locale: Locale, path: string[], result: Guidance): Guidance {
  const advice = firstStep(locale, path, withWorkplaceExample(locale, result));
  const index = advice.authorityIndex;
  if (index !== undefined && advice.context?.[index]) {
    const [, action] = advice.context[index];
    const followUp = ["Jak připravit odpověď", "Preparing your response", "So bereiten Sie Ihre Antwort vor"][language[locale]];
    return { ...advice, action, context: [
      [followUp, advice.action], ...advice.context.filter((_, n) => n !== index)
    ] };
  }
  const id = path.at(-1) ?? "";
  const note = practiceNote(locale, id);
  // Keep the actual request from the authority ahead of optional examples.
  if (!note || path.includes("vyzva")) return advice;
  return { ...advice, context: [...(advice.context ?? []), note] };
}

export function resultLabels(locale: Locale, hasContact: boolean) {
  const i = language[locale];
  return {
    rule: ["Co pro Vás platí", "What applies to you", "Was für Sie gilt"][i],
    duties: ["Vaše povinnosti", "Your obligations", "Ihre Pflichten"][i],
    offer: (hasContact ? ["S čím Vám pomůžeme", "How we can help", "So unterstützen wir Sie"] :
      ["Naše doporučení", "Our recommendation", "Unsere Empfehlung"])[i],
    docs: ["Co si připravit", "What to prepare", "Was Sie vorbereiten können"][i]
  };
}

// Use the very same resolved (and localized) answer as the screen, including
// any exceptions for this path. Never resolve a PDF using today's date again.
export function resultDocument(locale: Locale, result: Guidance, period: string, choices: string[],
  preview2027: boolean, extra: [string, string][] = []): GuideDocument {
  const labels = resultLabels(locale, Boolean(result.service || result.enquiry));
  return {
    locale, period, choices, title: result.title, answer: result.answer, lead: result.action,
    rule: result.rule, ruleLabel: labels.rule, dutiesTitle: result.dutiesTitle ?? labels.duties,
    duties: result.duties,
    sections: [
      ...(result.context ?? []), [labels.offer, result.offer], [labels.docs, result.docs], ...extra
    ],
    links: result.sources.map(key => ({ label: sources[key].label, href: sourceHref(key, preview2027) }))
  };
}
