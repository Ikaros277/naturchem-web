import type { Locale } from "@/lib/i18n/locales";
import type { Guidance } from "./results";

type Text = [cs: string, en: string, de: string];
type Visit = { prepare: Text; method: Text };

// Match the actual task. A single contact service covers several different visits.
const visits = {
  prach: {
    prepare: [
      "Domluvte směnu, kdy se obvykle práší. Ukažte nám, kde se materiál zpracovává a jak funguje odsávání. Odsávání kvůli měření nevypínejte.",
      "Choose a shift with typical dusty work. Show us where materials are processed and how extraction works. Keep extraction in use.",
      "Wählen Sie eine Schicht mit typischen staubigen Arbeiten. Zeigen Sie uns die Bearbeitungsstellen und die Absaugung. Lassen Sie die Absaugung in Betrieb."
    ],
    method: [
      "Při osobním odběru upevníme pracovníkovi malý odběrový nástavec na oděv poblíž obličeje. Čerpadlo přes filtr nasává vzduch při běžné práci. Zapíšeme, co pracovník dělal a jak dlouho.",
      "For personal sampling we clip a small sampler to clothing near the worker’s face. A pump draws air through a filter during normal work. We record each task and its duration.",
      "Bei einer personenbezogenen Messung befestigen wir den Probenehmer nahe am Gesicht an der Kleidung. Eine Pumpe zieht während der Arbeit Luft durch einen Filter. Wir erfassen Tätigkeiten und Dauer."
    ]
  },
  vypary: {
    prepare: [
      "Nachystejte názvy používaných výrobků včetně ředidel a čističů. Dejte nám vědět, kdy se míchá, nanáší a čistí.",
      "List products including thinners and cleaners. Tell us when mixing, application and cleaning take place.",
      "Notieren Sie die Produkte samt Verdünnern und Reinigern. Nennen Sie die Zeiten für Mischen, Auftragen und Reinigen."
    ],
    method: [
      "Podle složení přípravků vybereme látky, které má smysl sledovat. Při domluvených činnostech odebíráme vzduch v blízkosti obličeje pracovníka nebo na vybraném místě pracoviště.",
      "We use the product ingredients to select substances to test for. During the agreed tasks we sample air near the worker’s face or at a selected location in the work area.",
      "Anhand der Inhaltsstoffe wählen wir die zu untersuchenden Stoffe aus. Bei den vereinbarten Arbeiten nehmen wir Luftproben in Gesichtsnähe oder an ausgewählten Stellen im Arbeitsbereich."
    ]
  },
  iso: {
    prepare: [
      "Připravte bezpečnostní listy všech složek včetně tužidla. Označte, kdo směs připravuje, kdo ji nanáší a kdo čistí zařízení.",
      "Gather safety data sheets for all components, including the hardener. Identify who mixes and applies the product and who cleans the equipment.",
      "Halten Sie die Sicherheitsdatenblätter aller Komponenten einschließlich Härter bereit. Geben Sie an, wer mischt, aufträgt und die Geräte reinigt."
    ],
    method: [
      "Podle složení výrobku zvolíme, které diisokyanáty sledovat. Odběr vzduchu u pracovníka načasujeme na daný úkon, abychom zachytili i krátké práce, třeba míchání.",
      "We identify which diisocyanates to test for from the ingredients. We time air sampling near the worker to include short tasks such as mixing.",
      "Die Zusammensetzung bestimmt, welche Diisocyanate wir untersuchen. Wir stimmen die Luftproben beim Beschäftigten auf einzelne Vorgänge ab, auch kurze Arbeiten wie das Mischen."
    ]
  },
  hlukPrace: {
    prepare: [
      "Vyberte den, kdy běží obvyklé stroje. Domluvte s obsluhou, abychom mohli sledovat i krátké hlučné práce a přesuny mezi stanovišti.",
      "Choose a day when the usual machinery runs. Arrange for us to follow brief noisy tasks and moves between workstations.",
      "Wählen Sie einen Tag mit üblichem Maschinenbetrieb. Stimmen Sie mit den Beschäftigten ab, wann wir kurze laute Arbeiten und Arbeitsplatzwechsel erfassen können."
    ],
    method: [
      "Hluk měříme mikrofonem poblíž ucha pracovníka při jednotlivých činnostech. Podle toho, jak dlouho každá trvá, vyhodnotíme hluk za směnu.",
      "We measure noise near the worker’s ear during each task. We use the time spent on each task to assess noise exposure over the shift.",
      "Wir messen den Schall bei den einzelnen Tätigkeiten nahe am Ohr. Aus der jeweiligen Dauer ermitteln wir die Lärmbelastung der Schicht."
    ]
  },
  ruce: {
    prepare: [
      "Na dohodnutou směnu naplánujte pracovníkovi obvyklou práci se všemi stroji a nástroji, které máme změřit. Připravte i běžné nástavce a materiál. Pokud některý stroj v daný den nepoběží, dejte nám vědět předem.",
      "Schedule normal work with every machine and tool we are to measure on the agreed shift. Have the usual attachments and materials ready. Tell us in advance if a machine will be idle.",
      "Planen Sie für die vereinbarte Schicht die üblichen Arbeiten mit allen zu messenden Maschinen und Werkzeugen ein. Halten Sie Aufsätze und Material bereit. Melden Sie Stillstände vorab."
    ],
    method: [
      "Na každém stroji změříme vibrace u rukojeti nebo v místě, kde ruce drží opracovávaný díl. Obsluha pracuje jako obvykle. Společně s ní zjistíme, jak dlouho jednotlivé práce za směnu trvají.",
      "A sensor at the handle records vibration during real work such as grinding a part. We record how long the worker holds each running tool.",
      "Ein Sensor am Griff erfasst die Schwingungen bei der Arbeit, etwa beim Schleifen. Wir erfassen je Werkzeug, wie lange es die Person im Betrieb hält."
    ]
  },
  telo: {
    prepare: [
      "Domluvte řidiče, obvyklou trasu a všechna vozidla, která máme měřit. Pokud běžně jezdí s nákladem i bez něj, naplánujte oba druhy jízdy.",
      "Arrange a driver and a typical route. If trips alternate between loaded and empty, note the time for each.",
      "Planen Sie Fahrer und übliche Strecke ein. Halten Sie die Zeiten für Fahrten mit und ohne Last getrennt fest."
    ],
    method: [
      "Při jízdě měříme snímačem na sedadle, jaké otřesy se přenášejí na řidiče. Zaznamenáme i povrch trasy, zatížení a dobu jízdy.",
      "A seat sensor records vibration reaching the driver. We note the surface, load and driving time.",
      "Ein Sensor auf dem Sitz misst die Schwingungen, die beim Fahren auf den Körper wirken. Wir erfassen Fahrbahn, Last und Fahrzeit."
    ]
  },
  stanoviste: {
    prepare: [
      "Na domluvenou směnu zajistěte obsluhu a práci na všech měřených strojích. Pokud se při výrobě střídají různé rychlosti nebo výrobky, zahrňte je do plánu směny.",
      "Arrange access during normal production. Point out changes in product or machine speed.",
      "Ermöglichen Sie den Zugang während der üblichen Produktion. Weisen Sie uns auf Produktwechsel und unterschiedliche Drehzahlen hin."
    ],
    method: [
      "Podle polohy obsluhy měříme vibrace na sedadle nebo na ploše, kde pracovník stojí. Sledujeme, jak se otřesy mění během chodu stroje.",
      "We measure vibration on the seat or the surface the operator stands on, tracking changes over the machine cycle.",
      "Wir messen die Schwingungen am Sitz oder auf der Standfläche und verfolgen, wie sie sich im Maschinenzyklus ändern."
    ]
  },
  oboji: {
    prepare: [
      "Na den měření naplánujte obsluze práci se všemi měřenými stroji a vozidly. Připravte používané nářadí, příslušenství a materiál.",
      "Have the usual tools and machine or vehicle ready. List tool use separately from time sitting or standing on the machine.",
      "Halten Sie Werkzeuge und Maschine oder Fahrzeug bereit. Trennen Sie die Einsatzzeiten der Werkzeuge von Sitz- oder Stehzeiten an der Maschine."
    ],
    method: [
      "Přenos vibrací do rukou měříme u rukojeti. Pro celé tělo umístíme snímač na sedadlo nebo pod nohy obsluhy. Oba výsledky hodnotíme zvlášť.",
      "We measure hand vibration at the handle and whole-body vibration at the seat or underfoot. We assess them separately.",
      "Handschwingungen messen wir am Griff, Ganzkörperschwingungen am Sitz oder an der Standfläche. Wir werten beides getrennt aus."
    ]
  },
  teplo: {
    prepare: [
      "Domluvte termín, kdy budou zdroje tepla v obvyklém provozu. Ukažte nám, kde lidé pracují, kde čekají a kde se mohou ochladit.",
      "Pick a time when heat sources operate as usual. Show us where people work, wait and cool down.",
      "Wählen Sie einen Termin mit üblichem Betrieb der Wärmequellen. Zeigen Sie uns Arbeitsplätze, Wartebereiche und Orte zur Abkühlung."
    ],
    method: [
      "Přístroje umístíme tam, kde se lidé při práci zdržují. U pece tak zachytíme i sálavé teplo. Zohledníme, jak je práce namáhavá a jak dlouho u zdroje trvá.",
      "We position instruments where people work to capture effects such as radiant heat from a furnace. We consider physical effort and time near the heat source.",
      "Wir stellen die Geräte am Arbeitsort auf und erfassen so auch die Wärmestrahlung eines Ofens. Wir berücksichtigen körperliche Anstrengung und Aufenthaltsdauer."
    ]
  },
  venku: {
    prepare: [
      "Ukažte nám místa na slunci i ve stínu. Popište, jak se během dne mění činnosti a kdy mají pracovníci možnost se ochladit.",
      "Show us sunny and shaded work areas, the daily task schedule and opportunities to cool down.",
      "Zeigen Sie uns sonnige und schattige Arbeitsorte. Erläutern Sie den Tagesablauf und die Möglichkeiten zur Abkühlung."
    ],
    method: [
      "Přímo na pracovišti použijeme kulový teploměr, který zachytí i vliv slunce. Výsledky spojíme s dobou pobytu na jednotlivých místech a náročností práce.",
      "A globe thermometer at the work site captures the effect of sunlight. We account for time at each location and physical effort.",
      "Am Arbeitsort erfasst ein Globethermometer auch den Einfluss der Sonne. Wir berücksichtigen die Aufenthaltsdauer je Ort und die Arbeitsschwere."
    ]
  },
  stridani: {
    prepare: [
      "Projděte s námi trasu jedné směny. Označte i místa, kde se čeká, nakládá nebo odpočívá.",
      "Walk us through one shift, including waiting, loading and rest areas.",
      "Zeigen Sie uns den Weg während einer Schicht einschließlich Warte-, Lade- und Pausenbereichen."
    ],
    method: [
      "Měříme podmínky na vybraných místech uvnitř i venku. Ke každému výsledku přiřadíme dobu, kterou tam pracovník skutečně tráví.",
      "We measure conditions at selected indoor and outdoor points and match each result to the time spent there.",
      "Wir messen an ausgewählten Stellen innen und außen und ordnen jedem Wert die tatsächliche Aufenthaltsdauer zu."
    ]
  },
  chlad: {
    prepare: [
      "Domluvte přístup do chladných prostor. Ukažte, kde a na jak dlouho se mohou lidé mezi jednotlivými pobyty zahřát.",
      "Arrange access to cold areas. Show us where people warm up between visits and for how long.",
      "Ermöglichen Sie den Zugang zu den Kältebereichen. Zeigen Sie uns, wo und wie lange sich Beschäftigte zwischendurch aufwärmen."
    ],
    method: [
      "Teplotu měříme v místech práce. Sledujeme, jak dlouho trvá jeden pobyt v chladu, jak často se opakuje a jaký oděv lidé používají.",
      "We measure temperature where work takes place and record the length and frequency of cold periods and the clothing worn.",
      "Wir messen die Temperatur am Arbeitsort und erfassen Dauer und Häufigkeit der Kältephasen sowie die getragene Kleidung."
    ]
  },
  klima: {
    prepare: [
      "Zpřístupněte běžně obsazená místa i ta, kde si lidé stěžují na průvan nebo horko. Uveďte, jak je nastavené větrání a vytápění.",
      "Arrange access to occupied areas and places with reported draughts or heat. Note ventilation and heating settings.",
      "Machen Sie Arbeitsplätze und Stellen mit Zugluft oder Hitze zugänglich. Nennen Sie die Einstellungen von Lüftung und Heizung."
    ],
    method: [
      "U pracovních míst necháme přístroje zaznamenat teplotu, vlhkost a rychlost proudění vzduchu. Při měření si poznamenáme, jak běží větrání, chlazení nebo topení.",
      "At workstations we measure temperature, humidity and air speed. We record how the ventilation, cooling or heating is running.",
      "Wir messen Temperatur, Luftfeuchte und Luftgeschwindigkeit am Arbeitsplatz und halten den Betrieb von Lüftung, Kühlung oder Heizung fest."
    ]
  },
  svetlo: {
    prepare: [
      "Zpřístupněte pracovní plochy a ovládání svítidel. Řekněte nám, pokud ještě chybějí stoly nebo regály. Pro měření umělého osvětlení domluvíme, jak vyloučit denní světlo.",
      "Provide access to work surfaces and lighting controls. Mention any missing desks or shelves. We will agree how to exclude daylight for electric lighting tests.",
      "Machen Sie Arbeitsflächen und Lichtschalter zugänglich. Nennen Sie fehlende Tische oder Regale. Wir klären, wie sich Tageslicht bei der Kunstlichtmessung ausschließen lässt."
    ],
    method: [
      "Čidlem změříme, kolik světla dopadá na různá místa pracovní plochy. Například u pokladny nás zajímá plocha pultu, v uličce podlaha. Zjistíme i to, jak rovnoměrně je prostor osvětlený.",
      "A sensor measures light at several points, for example on a checkout counter or the floor of an aisle. We also check how evenly light is distributed.",
      "Ein Sensor erfasst das Licht an mehreren Punkten, etwa auf der Kassentheke oder dem Gangboden. Wir prüfen auch die Gleichmäßigkeit der Beleuchtung."
    ]
  },
  svetloVenku: {
    prepare: [
      "Zajistěte bezpečný přístup na rampy a trasy za tmy. Domluvte, kdo nám ukáže běžné nastavení světel.",
      "Arrange safe access to loading areas and routes after dark and someone to show us the usual lighting settings.",
      "Sorgen Sie nach Einbruch der Dunkelheit für sicheren Zugang zu Rampen und Wegen. Benennen Sie eine Person, die die übliche Beleuchtung zeigt."
    ],
    method: [
      "Při zapnutém osvětlení změříme světlo na více místech podél trasy i v místě práce. Z výsledků je vidět, kde je světla méně, například ve stínu přístřešku.",
      "With the lights on, we measure along routes and at work areas. Results show darker spots such as those under a canopy.",
      "Bei eingeschalteter Beleuchtung messen wir entlang der Wege und am Arbeitsort. So zeigen sich dunklere Stellen, etwa unter einem Vordach."
    ]
  },
  okoli: {
    prepare: [
      "Označte místo, kde je hluk slyšet, a čas, kdy se obvykle ozývá. Pokud se má měřit na soukromém pozemku nebo v bytě, domluvte přístup s vlastníkem či uživatelem.",
      "Mark where and when the noise is usually audible. If a private site or home is needed, arrange access with its owner or occupant.",
      "Markieren Sie Ort und Zeit des Geräuschs. Vereinbaren Sie bei Bedarf den Zugang zum Grundstück oder zur Wohnung mit Eigentümern oder Nutzern."
    ],
    method: [
      "V domluveném místě, třeba před oknem domu, měříme zvuk při provozu zařízení. Zaznamenáme i další zvuky, například projíždějící auta, abychom je mohli odlišit od sledovaného zdroje.",
      "We measure sound at the agreed location, for example outside a window, while equipment runs. We note other sounds such as passing cars to distinguish them from the source.",
      "Wir messen am vereinbarten Ort, etwa vor einem Fenster, während die Anlage läuft. Andere Geräusche wie vorbeifahrende Autos erfassen wir zur Abgrenzung mit."
    ]
  },
  doprava: {
    prepare: [
      "Vyznačte v mapě dotčený dům a silnici nebo trať. Poznamenejte si, kdy tudy projíždějí auta nebo vlaky, které Vás ruší.",
      "Mark the house and road or railway on a map. Note when the vehicles or trains responsible pass by.",
      "Markieren Sie Haus und Straße oder Bahnstrecke auf einer Karte. Notieren Sie die Zeiten der störenden Vorbeifahrten."
    ],
    method: [
      "U dotčeného domu zaznamenáváme zvuk v době průjezdů. Sledujeme i ostatní dění v okolí, abychom poznali, které zvuky patří k dopravě.",
      "We measure sound near the affected home as traffic passes and log other activity to distinguish traffic noise.",
      "Wir messen beim betroffenen Haus während der Vorbeifahrten und erfassen weitere Geräusche, um den Verkehrslärm abzugrenzen."
    ]
  },
  emise: {
    prepare: [
      "Určete, kdo nám ukáže výduchy a zajistí bezpečný přístup k místům měření. S obsluhou předem ověřte, kdy zařízení poběží v požadovaném režimu.",
      "Arrange a contact to identify the outlets and provide safe access to sampling points. Confirm when the plant can run under the required conditions.",
      "Benennen Sie eine Person für die Zuordnung der Austritte und den sicheren Zugang zu den Messstellen. Klären Sie, wann der erforderliche Betriebszustand möglich ist."
    ],
    method: [
      "Na domluveném výduchu měříme látky v odváděném vzduchu nebo spalinách. Podle druhu látky použijeme přístroj na místě nebo odebereme vzorek k rozboru. Zapíšeme, jak zařízení během měření pracovalo.",
      "At the selected outlet we test exhaust air or flue gas using instruments on site or samples for analysis, depending on the substance. We record the operating conditions.",
      "Am vereinbarten Austritt prüfen wir die Abluft oder das Abgas. Je nach Stoff messen wir vor Ort oder nehmen Proben zur Analyse. Wir dokumentieren den Betrieb während der Messung."
    ]
  },
  soubeh: {
    prepare: [
      "Vyberte směnu, při které se práce skutečně potkávají. Uveďte, kdy běží stroje, kdy se používá nářadí a kdy se práší.",
      "Pick a shift when tasks overlap. Note when machines and tools run and when dust is generated.",
      "Wählen Sie eine Schicht mit gleichzeitig anfallenden Arbeiten. Nennen Sie Maschinenlaufzeiten, Werkzeugeinsatz und Zeiten mit Staubentwicklung."
    ],
    method: [
      "Při broušení můžeme měřit hluk u ucha, vibrace u rukojeti a odebírat vzduch poblíž obličeje pracovníka. Předem domluvíme, která měření potřebujete a která lze provést současně.",
      "For grinding we can measure noise near the ear, vibration at the handle and sample air near the face. We agree which tests are needed and which can run together.",
      "Beim Schleifen können wir Schall am Ohr und Schwingungen am Griff messen sowie Luft in Gesichtsnähe beproben. Wir klären vorab, welche Messungen nötig und gleichzeitig möglich sind."
    ]
  },
  prace: {
    prepare: [
      "Vyberte jednu profesi a popište její směnu po jednotlivých úkolech. Přidejte, co už máte změřeno a co se od té doby změnilo.",
      "Choose one job and list its tasks over a shift. Include existing measurements and any changes since then.",
      "Beschreiben Sie für einen Beruf die einzelnen Aufgaben einer Schicht. Ergänzen Sie vorhandene Messungen und spätere Änderungen."
    ],
    method: [
      "Podle práce vybereme, co je třeba doplnit. Například u pily měříme hluk poblíž ucha obsluhy, při řezání můžeme také odebírat vzorky prachu přímo u pracovníka.",
      "We use the tasks to identify any gaps. For example, at a saw we can measure noise near the operator’s ear and sample dust close to the worker during cutting.",
      "Aus den Tätigkeiten ergibt sich, was fehlt. An einer Säge können wir etwa Lärm am Ohr messen und beim Sägen Staub direkt bei der Person erfassen."
    ]
  },
  hala: {
    prepare: [
      "Pokud už máte podmínky úřadu, označte v nich požadované doklady a termíny. Do plánku vyznačte stroje, místa práce a části haly, které už lze používat.",
      "If you have the authority’s conditions, mark required documents and deadlines. Show machinery, workstations and usable areas on a plan.",
      "Liegt der Bescheid vor, markieren Sie geforderte Nachweise und Fristen. Tragen Sie Maschinen, Arbeitsplätze und nutzbare Bereiche im Plan ein."
    ],
    method: [
      "Každý požadavek přiřadíme ke konkrétnímu místu a době. Hluk stroje měříme za chodu. U elektrického osvětlení měříme světlo na pracovních plochách bez vlivu denního světla. Proto mohou být potřeba různé termíny.",
      "We match each requirement to a place and time. Machinery noise needs operating equipment. Electric lighting is tested on work surfaces without daylight. Separate visits may be needed.",
      "Für jede Anforderung klären wir Ort und Zeit. Maschinenlärm messen wir im Betrieb, Kunstlicht auf den Arbeitsflächen ohne Tageslicht. Dafür können getrennte Termine nötig sein."
    ]
  }
} satisfies Record<string, Visit>;

type Kind = keyof typeof visits;
// Give the client something specific to check before using an existing report.
const checks: Partial<Record<Kind, Text>> = {
  prach: ["Odpovídá materiál, povrch dílů i způsob odsávání?", "Do the material, surface finish and extraction match?", "Stimmen Werkstoff, Oberfläche und Absaugung überein?"],
  vypary: ["Zahrnuje protokol i používaná ředidla a čištění?", "Does it cover the thinners and cleaning tasks?", "Sind Verdünner und Reinigungsarbeiten erfasst?"],
  iso: ["Souhlasí složení směsi, tužidlo i způsob nanášení?", "Do the mixture, hardener and application method match?", "Stimmen Mischung, Härter und Auftragsart überein?"],
  hlukPrace: ["Zachycuje i krátké hlučné práce a čas strávený u každého stroje?", "Does it cover brief noisy tasks and time at each machine?", "Sind kurze laute Arbeiten und die Zeiten je Maschine erfasst?"],
  ruce: ["Souhlasí nářadí i skutečný čas práce s ním?", "Do the tools and actual use times match?", "Stimmen Werkzeuge und tatsächliche Einsatzzeiten überein?"],
  telo: ["Souhlasí vozidlo, trasa, zatížení i doba jízdy?", "Do vehicle, route, load and driving time match?", "Stimmen Fahrzeug, Strecke, Last und Fahrzeit überein?"],
  stanoviste: ["Odpovídá místo obsluhy i chod stroje?", "Do operator position and machine settings match?", "Stimmen Bedienposition und Maschinenbetrieb überein?"],
  oboji: ["Máte zvlášť výsledky pro ruce a pro celé tělo?", "Are the results for hands and whole body separate?", "Sind Hand- und Ganzkörperschwingungen getrennt ausgewertet?"],
  teplo: ["Souhlasí délka práce u zdroje tepla i čas na ochlazení?", "Do time near the heat source and cooling breaks match?", "Stimmen Arbeitszeiten an der Wärmequelle und Abkühlpausen überein?"],
  venku: ["Odpovídá doba práce na slunci i ve stínu?", "Is time in the sun and shade accurate?", "Stimmen die Zeiten in der Sonne und im Schatten überein?"],
  stridani: ["Zahrnuje protokol pobyt uvnitř i venku?", "Does it cover time indoors and outdoors?", "Sind die Zeiten drinnen und draußen erfasst?"],
  chlad: ["Souhlasí počet i délka pobytů v chladu?", "Do the number and length of cold periods match?", "Stimmen Anzahl und Dauer der Kältephasen überein?"]
};

const tasks: Partial<Record<string, Kind>> = {
  prach: "prach", vypary: "vypary", iso: "iso", hlukPrace: "hlukPrace",
  ruce: "ruce", telo: "telo", stanoviste: "stanoviste", oboji: "oboji",
  teploBez: "teplo", teploTeplomer: "teplo", teploProtokol: "teplo",
  teploZmena: "teplo", zaverTeplo: "teplo", teploVenku: "venku", teploVenkovniProtokol: "venku",
  stridani: "stridani", chlad: "chlad", posouzeni: "prace", kategorieSoubeh: "soubeh",
  kolaudacePrace: "hlukPrace", kolaudaceVzduch: "vypary", doprava: "doprava", svetloVenku: "svetloVenku"
};

function visitKind(path: string[], service: Guidance["service"]): Kind | undefined {
  const id = path.at(-1) ?? "";
  const [base] = id.split("-");
  // A report submission, a breakdown or an authority decision has its own next steps.
  if (!service || ["mereni-protokol", "mereni-porucha", "mereni-posun", "ochrana", "hlukNejasny"].includes(id)) return;
  if (tasks[base]) return tasks[base];
  switch (service) {
    case "emise": case "svetlo": case "klima": return service;
    case "hluk": return "okoli";
    case "hala": case "kolaudace": return "hala";
    case "prace":
      if (/^(kategorieDva|kategorieTri|prvni)-|^rizikovaDva$/.test(id) && !id.endsWith("-chybi")) return;
      // A client who already has some results may have selected the trade several steps ago.
      for (let i = path.length - 2; i >= 0; i--) {
        if (tasks[path[i]]) return tasks[path[i]];
      }
      return "prace";
  }
}

export function measurementPlan(locale: Locale, path: string[], result: Guidance) {
  const kind = visitKind(path, result.service);
  if (!kind) return;
  const id = path.at(-1) ?? "";
  const index = { cs: 0, en: 1, de: 2 }[locale];
  const t = (...copy: Text) => copy[index];
  const existing = /-protokol$|Protokol-|^protokolPrace$|^vysvetleni|^mereni-vysledky$|-chybi$/.test(id)
    || path.includes("vysledekPrace") || path.includes("zaverTeplo");
  const newWork = (id.endsWith("-nova") || id.startsWith("kategorieNova-")) && result.duties?.length === 3;
  const changed = id.endsWith("-zmena") && result.duties?.length === 2;
  const handover = id.startsWith("kolaudace") || kind === "hala";
  // Retain every original duty and source. Only fold the comparison of possible
  // categories when the customer hasn't asked about one specific category.
  const detail = newWork || changed;
  const nextStep = () => {
    if (newWork) return t(
      "Protokol použijte při hodnocení celé práce. Pokud vyjde druhá kategorie, v běžném provozu do ní práci zařaďte do 30 kalendářních dnů od zahájení a hned to oznamte hygieně. Pro třetí nebo čtvrtou kategorii podejte ve stejné lhůtě žádost.",
      "Assess the whole job using the results. In ordinary operation, within 30 calendar days of starting work, assign category 2 or apply for category 3 or 4 if applicable. Notify the public health authority immediately after assigning category 2.",
      "Bewerten Sie die gesamte Tätigkeit anhand der Ergebnisse. Im Regelbetrieb haben Sie ab Arbeitsbeginn 30 Kalendertage für die Einstufung in Kategorie 2 oder den Antrag auf Kategorie 3 oder 4, sofern zutreffend. Melden Sie Kategorie 2 danach unverzüglich der Gesundheitsbehörde."
    );
    if (changed) return t(
      "Zjistěte, zda změna ovlivní zařazení práce. Při přechodu z první do běžné druhé kategorie práci zařaďte do 30 kalendářních dnů od změny a hned ji oznamte hygieně. Pokud se mění zařazení do rizikové kategorie, podejte žádost hygieně bezodkladně.",
      "Check how the change affects the job. For a move from category 1 to ordinary category 2, classify within 30 calendar days of the change and notify the health authority immediately. If it affects classification as hazardous work, apply without delay.",
      "Prüfen Sie die Auswirkungen. Beim Wechsel von Kategorie 1 in die reguläre Kategorie 2 stufen Sie die Arbeit binnen 30 Kalendertagen ab der Änderung ein und melden dies sofort der Gesundheitsbehörde. Bei Auswirkungen auf die Einstufung als Risikoarbeit stellen Sie unverzüglich einen Antrag."
    );
    if (handover) return t(
      "Projděte požadavky úřadu bod po bodu. Ke každému přiřaďte příslušný protokol a zkontrolujte, že zahrnuje správná místa i požadovaný provoz.",
      "Match each condition to a report. Check that the locations and operating conditions match the authority’s request.",
      "Ordnen Sie jeder Auflage den passenden Bericht zu. Prüfen Sie, ob Messorte und Betriebsbedingungen der Vorgabe entsprechen."
    );
    if (kind === "emise") return t(
      "V protokolu přiřaďte výsledky ke správnému výduchu a látce. Podle povolení si poznamenejte další termín a určete, kdo ve firmě ohlídá hlášení.",
      "Match each result to the outlet and substance. Use the permit to plan the next date and assign someone to track reporting.",
      "Ordnen Sie jedes Ergebnis dem Austritt und Stoff zu. Planen Sie anhand der Genehmigung den nächsten Termin und benennen Sie eine Person für die Meldungen."
    );
    if (kind === "okoli" || kind === "doprava") return t(
      "V protokolu si zkontrolujte místo, čas a zdroj hluku. Pokud měření vyžádal úřad, porovnejte tyto údaje s jeho zadáním a dodržte termín pro předložení.",
      "Check the location, time and noise source in the report. If an authority requested it, match these to the request and meet the submission deadline.",
      "Prüfen Sie Ort, Zeit und Geräuschquelle im Bericht. Bei einer behördlichen Anforderung gleichen Sie die Angaben mit der Vorgabe ab und beachten die Abgabefrist."
    );
    if (kind === "svetlo" || kind === "svetloVenku" || kind === "klima") return t(
      "Podle plánku najděte v protokolu jednotlivá místa. Pokud některé nevyhovuje, domluvte úpravu právě tam a ověřte, že pomohla.",
      "Locate each point in the report using the plan. If a location falls short, address it and check the effect.",
      "Ordnen Sie die Messstellen anhand des Plans zu. Bei Abweichungen veranlassen Sie dort eine Anpassung und prüfen die Wirkung."
    );
    const check = checks[kind]?.[index] ?? t(
      "Jsou v něm všechny důležité činnosti a jejich délka?",
      "Does it cover all relevant tasks and their duration?",
      "Sind alle wesentlichen Tätigkeiten und Zeiten erfasst?"
    );
    return t(
      "Porovnejte protokol s běžnou směnou. " + check + " Rozdíly proberte s technikem. Podle výsledků upravte ochranu pracovníků a ověřte, že funguje.",
      "Compare the report with a normal shift. " + check + " Discuss any gaps with the technician. Adapt worker protection to the findings and check its effectiveness.",
      "Vergleichen Sie den Bericht mit einer üblichen Schicht. " + check + " Klären Sie Abweichungen mit dem Messteam. Passen Sie Schutzmaßnahmen an die Ergebnisse an und prüfen Sie die Wirkung."
    );
  };
  return {
    detail,
    // Instructions on existing reports, exceptional regimes and filing come first.
    priority: !detail && (existing || kind === "emise" || id === "doprava" || id.startsWith("kategorie") || id.startsWith("teploZmena") || /-(overit|stavba|zkusebni)$/.test(id) || id === "zkusebni" || id === "kolaudaceNevim"),
    prepareHeading: existing
      ? t("Co připravit pro případné doměření", "What to prepare if more testing is needed", "Vorbereitung für eine mögliche Nachmessung")
      : t("Co si připravit", "What to prepare", "Was Sie vorbereiten können"),
    prepare: visits[kind].prepare[index],
    method: visits[kind].method[index],
    heading: existing ? t("Jak by doměření probíhalo", "How further testing would work", "So würde die Nachmessung ablaufen")
      : t("Jak měření probíhá", "How we measure", "So läuft die Messung ab"),
    next: nextStep()
  };
}
