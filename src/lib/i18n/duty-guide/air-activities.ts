import type { QuantityId, SourceFamily, sourceFamilies } from "@/lib/stationary-source-guide";

type Technology = typeof sourceFamilies[SourceFamily]["options"][number]["id"];
type Pair = readonly [string, string];

export const activities: Record<Technology, Pair> = {
  "gas-boiler": ["Natural gas boiler only", "Kessel ausschließlich für Erdgas"],
  "other-boiler": ["Boiler using another fuel or multiple fuels", "Kessel für andere oder mehrere Brennstoffe"],
  "piston-engine": ["Stationary reciprocating engine, e.g. a diesel generator", "Ortsfester Kolbenmotor, z. B. Dieselaggregat"],
  "gas-turbine": ["Stationary gas turbine", "Ortsfeste Gasturbine"],
  "other-combustion": ["Direct process heating or other equipment", "Direkte Prozesswärme oder andere Anlage"],
  "wet-metal": ["Wet coating of metal parts, excluding vehicles, strips and coils", "Nasslackierung von Metallteilen außer Fahrzeugen, Bändern und Coils"],
  "wet-wood": ["Coating wood surfaces", "Beschichtung von Holzoberflächen"],
  powder: ["Plastic powder coating", "Kunststoffpulverbeschichtung"],
  cleaning: ["Solvent cleaning or degreasing, excluding substances under code 9.5", "Reinigung oder Entfettung mit Lösemitteln außer Stoffen nach Code 9.5"],
  composites: ["Composites made from liquid unsaturated polyester resins containing styrene", "Verbundwerkstoffe aus flüssigen ungesättigten Polyesterharzen mit Styrol"],
  "auto-or-other": ["Vehicle coating, other cleaning agents or another activity", "Fahrzeuglackierung, andere Reinigungsmittel oder andere Tätigkeit"],
  weld: ["Welding metals", "Schweißen von Metallen"],
  grind: ["Grinding metal or plastics", "Schleifen von Metallen oder Kunststoffen"],
  "different-metal": ["Cutting, machining, plating or combined processes", "Schneiden, Zerspanen, Metallbeschichtung oder kombinierte Verfahren"],
  "wood-processing": ["Joinery, sawing, machining, wood chips or pellets", "Tischlerei, Sägen, Bearbeitung, Hackschnitzel oder Pellets"],
  "wood-board": ["Manufacture of particleboard, fibreboard or OSB", "Herstellung von Span-, Faser- oder OSB-Platten"],
  "other-wood": ["Other or combined operations", "Sonstiger oder kombinierter Betrieb"],
  "chemical-finish": ["Chemical polishing of glass", "Chemisches Polieren von Glas"],
  "other-glass": ["Melting, surface treatment or other process", "Schmelzen, Oberflächenveredelung oder anderes Verfahren"],
  crush: ["Processing aggregates or building materials, including recycling but excluding asphalt", "Aufbereitung von Gesteinskörnungen oder Baustoffen, einschließlich Recycling, außer Asphalt"],
  store: ["Separate open bulk storage outside construction sites and other listed operations", "Eigenständiges offenes Schüttgutlager außerhalb von Baustellen und anderen gelisteten Betrieben"],
  asphalt: ["Asphalt mixing, bitumen mixing or recycling asphalt surfaces", "Asphalt- oder Bitumenmischanlage oder Recycling von Asphaltdecken"],
  biological: ["Biodegradation or solidification, excluding composting", "Biologischer Abbau oder Verfestigung, keine Kompostierung"],
  water: ["Wastewater treatment by design population equivalent", "Kläranlage nach Ausbaugröße in Einwohnerwerten"],
  compost: ["Composting or biological waste treatment", "Kompostierung oder biologische Abfallbehandlung"],
  landfill: ["Landfill", "Abfalldeponie"],
  "other-waste": ["Other treatment", "Andere Behandlung"],
  animals: ["Livestock farming", "Nutztierhaltung"],
  "other-farming": ["Biogas, feed production or other activity", "Biogas, Futtermittel oder andere Tätigkeit"],
  known: ["Other known process", "Anderes bekanntes Verfahren"],
  unknown: ["Process not yet identified", "Verfahren noch unklar"]
};

export const parameters: Record<QuantityId, Pair> = {
  thermal: ["Rated thermal input of the fuel, not electrical or heat output", "Feuerungswärmeleistung, nicht elektrische Leistung oder Nutzwärmeleistung"],
  electric: ["Total electrical input for this process", "Gesamte elektrische Leistungsaufnahme des Verfahrens"],
  solvent: ["Design annual consumption of organic solvents, excluding other paint ingredients", "Ausgelegter Jahresverbrauch organischer Lösemittel ohne übrige Lackbestandteile"],
  voc: ["Design annual VOC consumption including styrene in raw materials", "Ausgelegter VOC-Jahresverbrauch einschließlich Styrol in den Rohstoffen"],
  woodVolume: ["Design annual input volume of raw material", "Geplantes jährliches Einsatzvolumen des Rohmaterials"],
  materialDaily: ["Total design capacity per day by volume", "Gesamte Auslegungskapazität pro Tag nach Volumen"],
  depositArea: ["Design area for open storage and handling of bulk materials", "Geplante offene Lager- und Umschlagfläche für Schüttgut"],
  inhabitants: ["Design capacity in population equivalents", "Ausbaugröße in Einwohnerwerten"],
  ammonia: ["Annual ammonia emissions at design capacity", "Jährliche Ammoniakemissionen bei Auslegungskapazität"],
  pile: ["Design capacity per batch", "Auslegungskapazität pro Ansatz"],
  annualWaste: ["Design annual waste processing capacity", "Jährliche Auslegungskapazität für die Abfallbehandlung"],
  dailyLandfill: ["Waste accepted per day", "Täglich angenommene Abfallmenge"],
  landfillTotal: ["Total design capacity, not remaining capacity", "Gesamte Auslegungskapazität, nicht die Restkapazität"]
};
