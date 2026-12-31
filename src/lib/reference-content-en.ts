/** Reference page content — areas, segments and anonymised project examples. */

export type ReferenceArea = {
  title: string;
  description: string;
  contactService: string;
  imageSrc: string;
};

export type ReferenceExample = {
  id: string;
  title: string;
  operationType: string;
  scope: string;
  output: string;
  text: string;
  tags: readonly string[];
  href: string;
  contactService: string;
  cta: "Request a similar project" | "Send documents for review" | "Request measurement / study";
  documented?: boolean;
};

export const referenceEyebrow = "Selected projects";

export const referenceIntro =
  "See what we measured at industrial sites and which studies or documents we prepared for new permits and changes to existing operations.";

export const referenceCustomersIntro =
  "A selection of clients we have worked with in manufacturing, energy and the public sector.";

export const referenceExamplesHeading = "Project examples from practice";

export const referenceAreasHeading = "References by industry and operation type";

export function getReferenceExamplesById(): Map<string, ReferenceExample> {
  return new Map(referenceExamples.map((example) => [example.id, example]));
}

export const referenceAreas: readonly ReferenceArea[] = [
  {
    title: "Industry and automotive",
    description:
      "We measure emissions, workplace exposure and equipment noise, and prepare supporting documents for production changes.",
    contactService: "Měření emisí",
    imageSrc: "/hero/provozy/automotive.webp"
  },
  {
    title: "Energy, boiler plants and cogeneration",
    description:
      "Emission measurements at boiler plants and cogeneration units, dispersion studies, operating permits, ISPOP and operating rules.",
    contactService: "Měření emisí",
    imageSrc: "/hero/provozy/kotelny.webp"
  },
  {
    title: "Paint shops and surface treatment",
    description:
      "VOC/TOC and particulate matter measurements, new exhaust stacks, EIA, dispersion studies and supporting documentation for permitting paint technologies.",
    contactService: "Měření emisí",
    imageSrc: "/hero/provozy/lakovny.webp"
  },
  {
    title: "Agriculture and biogas",
    description:
      "Biogas plant emission measurements, EIA and scoping, dispersion studies, operating rules and supporting documentation for agricultural sites.",
    contactService: "Rozptylové studie",
    imageSrc: "/hero/provozy/bioplyn-biometan.webp"
  },
  {
    title: "Waste, recycling and landfills",
    description:
      "Dispersion and noise studies, expert reports, EIA, operating rules and capacity changes at waste facilities.",
    contactService: "Rozptylové studie",
    imageSrc: "/hero/provozy/odpady-recyklace.webp"
  },
  {
    title: "Construction and infrastructure",
    description:
      "We assess noise from ventilation systems and other equipment. We prepare studies for the design stage and measure noise for occupancy approval where the project calls for it.",
    contactService: "Měření hluku a akustika",
    imageSrc: "/hero/provozy/stavebni-zamery.webp"
  },
  {
    title: "Public sector and healthcare",
    description:
      "Noise and dispersion assessment, workplace measurements, supporting documentation for public buildings and operations.",
    contactService: "Měření hluku a akustika",
    imageSrc: "/hero/provozy/verejne-budovy.webp"
  },
  {
    title: "Designers, investors and EIA",
    description:
      "Coordination of measurements, studies and technical appendices for EIA, operating permits and communication with authorities.",
    contactService: "EIA a oznámení záměru",
    imageSrc: "/hero/provozy/odborne-posudky-povoleni.webp"
  }
] as const;

/** Selection of 16 anonymised examples for the website (from internal records). */
export const referenceExamples: readonly ReferenceExample[] = [
  {
    id: "kovovyroba-vibrace",
    title: "Hand-arm vibration in metalworking",
    operationType: "Metalworking with hand-held power tools",
    scope: "Hand-arm vibration in five jobs involving power tools",
    output: "Vibration measurement and assessment report for job categorisation.",
    text: "We measured hand-arm vibration in five jobs involving power tools. We documented the results alongside the tasks performed so the employer could classify the work.",
    tags: ["Vibration","Job categorisation"],
    href: "/sluzby/mereni-vibraci",
    contactService: "Měření vibrací",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "osvetleni-hala-kolaudace",
    title: "Production hall before machinery installation",
    operationType: "South Bohemia, 2015",
    scope: "Lighting before installation",
    output: "Lighting report for occupancy approval.",
    text: "Before the welding machines arrived, we identified the future operator positions from the drawings and agreed them with the production manager. We measured artificial lighting at these positions for occupancy approval.",
    tags: ["Lighting","Occupancy approval"],
    href: "/sluzby/mereni-osvetleni",
    contactService: "Měření osvětlení",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "osvetleni-prodejna-tisku",
    title: "Newsagent’s shop with a service counter",
    operationType: "South Bohemia, 2024",
    scope: "Workstations and aisles",
    output: "Report distinguishing work areas from walkways.",
    text: "For occupancy approval, we measured lighting at work surface height at the counter and just above floor level in the aisles. We assessed these areas separately.",
    tags: ["Lighting","Retail"],
    href: "/sluzby/mereni-osvetleni",
    contactService: "Měření osvětlení",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "osvetleni-samoobsluha",
    title: "Grocery store during shelf installation",
    operationType: "Vysočina Region, 2026",
    scope: "Sales area during fit-out",
    output: "Assessment of the sales area as laid out on the measurement date.",
    text: "The lighting was operational but the shelving layout was not final. We measured illuminance at 101 points after dark for the store’s occupancy approval.",
    tags: ["Lighting","Occupancy approval"],
    href: "/sluzby/mereni-osvetleni",
    contactService: "Měření osvětlení",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "osvetleni-vyroba-sklady",
    title: "Lighting in production and storage halls",
    operationType: "Manufacturing and storage, 2025",
    scope: "Lighting levels and uniformity",
    output: "Report assessing each space separately.",
    text: "We checked illuminance and uniformity in four production and storage halls after sunset. Activity was reduced so that staff and handling equipment would not cast shadows at the measurement points.",
    tags: ["Lighting","Warehouses"],
    href: "/sluzby/mereni-osvetleni",
    contactService: "Měření osvětlení",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "lesni-provoz-hluk-vibrace",
    title: "Noise and vibration in forestry",
    operationType: "South Bohemia, 2026",
    scope: "Logging and timber handling",
    output: "Separate occupational noise and vibration reports.",
    text: "We measured hand-arm vibration for a chainsaw operator and whole-body vibration at the seat of a wheeled loader. We also measured noise during both workers’ usual tasks.",
    tags: ["Job categorisation","Vibration","Noise"],
    href: "/sluzby/mereni-vibraci",
    contactService: "Měření vibrací",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "hluk-cerpaci-stanice",
    title: "Filling station beside a busy road",
    operationType: "Filling station, 2025",
    scope: "Ventilation noise and road traffic",
    output: "Results for each location with ventilation on and off.",
    text: "To separate ventilation noise from road traffic, we took daytime and night-time measurements at eight points along the site boundary, with the ventilation both on and off.",
    tags: ["Environmental noise","Ventilation"],
    href: "/sluzby/mereni-hluku",
    contactService: "Měření hluku a akustika",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "terenni-upravy-studie",
    title: "Noise and dust from material deliveries",
    operationType: "Earthworks",
    scope: "Transport, spreading and compaction",
    output: "Noise and air dispersion studies for the same project.",
    text: "We modelled noise from deliveries, spreading and compaction for two work locations. We assessed dust dispersion for typical and peak delivery volumes.",
    tags: ["Noise study","Dispersion study"],
    href: "/sluzby/hlukove-studie",
    contactService: "Hlukové studie",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "rozptyl-recyklace",
    title: "Recycling centre in South Bohemia, 2025",
    operationType: "Recycling facility at a quarry",
    scope: "Crushing, screening and transport",
    output: "Air dispersion study and expert assessment for permitting.",
    text: "We assessed the planned recycling centre at a quarry. The calculations covered crushing, screening, material handling and associated traffic.",
    tags: ["Dispersion studies","Expert assessments","Recycling"],
    href: "/sluzby/rozptylove-studie",
    contactService: "Rozptylové studie",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "ippc-bioodpad",
    title: "Integrated permit for biological waste treatment",
    operationType: "Biological waste treatment plant",
    scope: "IPPC application",
    output: "Application with a list of technical annexes.",
    text: "We prepared the integrated permit application, including a description of the process and the supporting technical documents.",
    tags: ["IPPC","Waste"],
    href: "/sluzby/ippc-integrovana-povoleni",
    contactService: "IPPC",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "ippc-skladka",
    title: "Amendment to a landfill permit",
    operationType: "Landfill",
    scope: "Integrated permit amendment",
    output: "Application to amend the integrated permit and supporting documents.",
    text: "We described the facility, operating conditions and associated environmental impacts in the application to amend its integrated permit.",
    tags: ["IPPC","Waste"],
    href: "/sluzby/ippc-integrovana-povoleni",
    contactService: "IPPC",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "bezpecnostni-listy-smesi",
    title: "Safety data sheets for construction products",
    operationType: "Construction mixtures",
    scope: "Grout and fireclay mortar",
    output: "A safety data sheet for each mixture.",
    text: "We prepared safety data sheets for grout and fireclay mortar covering product use, handling and storage.",
    tags: ["Safety data sheets","Chemicals"],
    href: "/sluzby/bezpecnostni-listy",
    contactService: "Bezpečnostní listy",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "chemie-lepidla",
    title: "Adhesives in woodworking",
    operationType: "Woodworking plant",
    scope: "Review of adhesive safety data sheets",
    output: "Written assessment and practical recommendations.",
    text: "We reviewed the safety data sheets in the context of handling practices and working conditions. Our assessment included recommendations for selecting mixtures.",
    tags: ["Chemicals","Safety data sheets"],
    href: "/sluzby/chemicke-latky",
    contactService: "Chemické látky",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "ispop-kotelna-obce",
    title: "ISPOP reporting for a municipal biomass plant",
    operationType: "Municipal boiler plant",
    scope: "Annual operating records",
    output: "Annual report and confirmation of submission to ISPOP.",
    text: "We compiled the summary operating records for a biomass boiler plant and submitted the report through ISPOP. We supplied the system’s confirmation of receipt.",
    tags: ["ISPOP","Boiler plants"],
    href: "/sluzby/ispop",
    contactService: "ISPOP",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "eia-recyklace-kovu",
    title: "Project notification for metal recycling",
    operationType: "Metal recovery facility",
    scope: "Thermal processing of recycled metal",
    output: "Updated EIA notification.",
    text: "We updated the project notification to describe the process, assess impacts on the surrounding area and address comments on the original notification.",
    tags: ["EIA","Recycling"],
    href: "/sluzby/eia-oznameni-zameru",
    contactService: "EIA a oznámení záměru",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "lakovna-diisokyanaty",
    title: "Workplace air in a paint shop",
    operationType: "Industrial paint shop",
    scope: "Sampling during normal use of two-component coatings",
    output: "Workplace air measurement report.",
    text: "We collected air samples for the determination of diisocyanates and organic substances during routine work with two-component coatings.",
    tags: ["Diisocyanates","Workplace environment"],
    href: "/sluzby/mereni-diisokyanatu",
    contactService: "Měření pracovního prostředí",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "povoleni-motorgenerator",
    title: "Operating permit for a diesel generator",
    operationType: "Generator at a manufacturing site",
    scope: "Operating permit amendment",
    output: "Expert assessment and application for a permit amendment.",
    text: "We prepared an expert assessment and application to amend the operating permit for a new diesel generator at a manufacturing site.",
    tags: ["Operating permit","Expert assessment"],
    href: "/sluzby/povoleni-provozu",
    contactService: "Odborné posudky",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "lak-automotive-emise",
    title: "Paint booths — TOC emission measurements",
    operationType: "wet paint shop for industrial components",
    scope: "TOC and ventilation parameters at five paint booth exhausts",
    output: "Emission measurement report for five paint booths.",
    text: "We measured emissions at five exhausts of a wet paint shop. The report documents TOC results and ventilation parameters for each exhaust.",
    tags: ["Emissions", "TOC", "Paint shop"],
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "bps-emise",
    title: "Biogas plant — cogeneration emissions",
    operationType: "biogas plant / cogeneration unit",
    scope: "emissions measurement of one cogeneration unit under steady operation",
    output: "Emissions measurement report for the cogeneration unit.",
    text: "We measured emissions from one cogeneration unit at a biogas plant under steady operation. The results were documented in an emissions measurement report.",
    tags: ["Emissions", "Cogeneration"],
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Request measurement / study",
    documented: true
  },
  {
    id: "bps-serie-emise",
    title: "Biogas plant — two cogeneration units",
    operationType: "biogas plant with two cogeneration units",
    scope: "emission measurements for two cogeneration units at one biogas plant",
    output: "Emission measurement report for both cogeneration units.",
    text: "We measured emissions from two cogeneration units at one biogas plant. Results for both sources were documented in one report.",
    tags: ["Emissions", "Biogas"],
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "plyn-kotelna-emise",
    title: "Central boiler plant — biomass emissions",
    operationType: "central boiler plant with two biomass boilers",
    scope: "emission measurements of two wood biomass boilers",
    output: "Emission measurement report for both biomass boilers.",
    text: "We measured emissions from two wood biomass boilers at a central boiler plant. The report documents the results for both boilers.",
    tags: ["Emissions", "Biomass"],
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Request measurement / study",
    documented: true
  },
  {
    id: "hala-pp",
    title: "Automotive manufacturing — workplace environment",
    operationType: "manufacturing plant with assembly lines, a foundry and mould maintenance",
    scope: "noise, microclimatic conditions and organic substances at selected workplaces",
    output: "Separate reports on noise, microclimate and workplace air measurements.",
    text: "In automotive manufacturing, we measured occupational noise, microclimatic conditions and organic substances. The outputs were documented in separate reports.",
    tags: ["Workplace environment", "Microclimate", "Noise"],
    href: "/sluzby/pracovni-prostredi",
    contactService: "Měření pracovního prostředí",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "svarovna-pp",
    title: "Welding shop — occupational noise",
    operationType: "welding shop / metalworking operation",
    scope: "noise measurement for the welder job role",
    output: "Noise measurement and assessment report for work categorisation.",
    text: "We measured occupational noise for a welder in a metalworking facility. The results were documented in a report for work categorisation.",
    tags: ["Noise", "Work categorisation"],
    href: "/sluzby/pracovni-prostredi",
    contactService: "Měření pracovního prostředí",
    cta: "Request a similar project",
    documented: true
  },
  {
    id: "tcp-hluk",
    title: "Heat pump — noise in the surroundings",
    operationType: "building technical equipment",
    scope: "outdoor noise in a protected area",
    output: "Noise measurement and assessment report for the outdoor unit.",
    text: "We measured noise during operation of a heat pump outdoor unit in a protected outdoor area. The results and assessment were documented in a report.",
    tags: ["Noise", "Occupational health"],
    href: "/sluzby/mereni-hluku",
    contactService: "Měření hluku a akustika",
    cta: "Request measurement / study",
    documented: true
  },
  {
    id: "vzt-hluk-studie",
    title: "HVAC — noise study",
    operationType: "HVAC / process equipment",
    scope: "calculation or measurement of technology noise",
    output: "supporting documentation for occupancy approval, regional hygiene station or building authority",
    text: "We prepared a noise assessment of the technology relative to the nearest buildings. The documentation supported occupancy approval and discussions with authorities.",
    tags: ["Noise", "Occupational health", "HVAC"],
    href: "/sluzby/hlukove-studie",
    contactService: "Hlukové studie",
    cta: "Request measurement / study"
  },
  {
    id: "rozptyl-kotelna",
    title: "New gas boiler plant — dispersion study",
    operationType: "food / industrial operation",
    scope: "several gas boilers, exhaust stacks, immission contributions",
    output: "dispersion study for the permitting process",
    text: "We prepared a dispersion study for a new boiler plant with immission contributions to the surroundings. Inputs: exhaust stacks, operating regime and source parameters.",
    tags: ["Dispersion", "Regional authority", "EIA"],
    href: "/sluzby/rozptylove-studie",
    contactService: "Rozptylové studie",
    cta: "Request measurement / study"
  },
  {
    id: "kompost-studie",
    title: "Composting facility — expert report, dispersion and noise",
    operationType: "composting facility / waste treatment plant",
    scope: "expert report, dispersion study, noise study",
    output: "set of supporting documentation for permitting proceedings",
    text: "We combined an expert report, dispersion study and noise study for a waste facility. The outputs went into a single permitting process.",
    tags: ["Dispersion", "Noise", "EIA", "Regional authority"],
    href: "/sluzby/odborne-posudky",
    contactService: "Odborné posudky",
    cta: "Request measurement / study"
  },
  {
    id: "eia-lak",
    title: "Sheet metal paint shop — EIA",
    operationType: "paint shop / surface treatment",
    scope: "EIA, technology, emissions, operating regime",
    output: "project notification and appendices for the permitting process",
    text: "We prepared EIA and technical appendices for a sheet metal paint shop including emission inputs and operating regime.",
    tags: ["EIA", "Emissions", "Regional authority"],
    href: "/sluzby/eia-oznameni-zameru",
    contactService: "EIA a oznámení záměru",
    cta: "Request measurement / study"
  },
  {
    id: "slevarna-eia",
    title: "Foundry — modernisation and EIA",
    operationType: "foundry / metal production",
    scope: "EIA, expert report, dispersion study, noise study",
    output: "comprehensive set of permitting documentation",
    text: "For foundry modernisation we aligned EIA, expert report, dispersion and noise into a single set of documentation for the technology change.",
    tags: ["EIA", "Dispersion", "Noise", "Regional authority"],
    href: "/sluzby/eia-posudky-poradenstvi",
    contactService: "EIA a oznámení záměru",
    cta: "Request measurement / study"
  },
  {
    id: "provozni-rad-odpady",
    title: "Updated operating rules for test furnaces",
    operationType: "fire testing facility",
    scope: "updating operating rules for air protection",
    output: "Updated operating rules for the air pollution source.",
    text: "We updated the operating rules for a fire testing facility with test furnaces, covering technology, operating records and procedures for abnormal operating conditions.",
    tags: ["Operating rules", "Air"],
    documented: true,
    href: "/sluzby/provozni-rady",
    contactService: "Provozní řády",
    cta: "Request a similar project"
  },
  {
    id: "ispop-vice",
    title: "ISPOP reporting for an industrial site",
    operationType: "industrial site with boiler rooms and surface treatment",
    scope: "annual operating records and ISPOP submission",
    output: "Annual operating report and confirmation of submission.",
    text: "We prepared annual operating records for boiler rooms and surface treatment equipment and submitted the report to ISPOP. Submission is documented by a system confirmation.",
    tags: ["ISPOP", "Air"],
    documented: true,
    href: "/sluzby/ispop",
    contactService: "ISPOP",
    cta: "Request a similar project"
  },
  {
    id: "ghg-overovani",
    title: "Review of energy data and GHG calculations",
    operationType: "manufacturing company",
    scope: "review of energy data and related emission calculations",
    output: "Calculation file and written explanation of data revisions.",
    text: "We reviewed energy data and related emission calculations for purchased electricity. The work included a calculation file and an explanation of revisions. This is not accredited EU ETS verification.",
    tags: ["GHG", "Emission data"],
    documented: true,
    href: "/sluzby/ghg-overovani",
    contactService: "GHG",
    cta: "Request a similar project"
  },
  {
    id: "hluk-jednotka-zatizeni",
    title: "Heat pump noise under load",
    operationType: "Heat pump",
    scope: "Heat pump noise under load",
    output: "Outdoor unit noise measurement report.",
    text: "We started the outdoor unit with the aim of reaching full load during the noise measurement. We also documented intermittent background noise from nearby sources.",
    tags: ["Noise"],
    documented: true,
    href: "/sluzby/mereni-hluku",
    contactService: "Měření hluku a akustika",
    cta: "Request a similar project"
  },
  {
    id: "svarovani-vrtani-brouseni",
    title: "Noise and vibration when preparing parts for welding",
    operationType: "Welding shop",
    scope: "Noise and vibration when preparing parts for welding",
    output: "Separate noise and vibration reports.",
    text: "We recorded drilling and grinding times separately from welding and material preparation. We measured vibration at each hand separately while the worker used the drill.",
    tags: ["Vibration"],
    documented: true,
    href: "/sluzby/mereni-vibraci",
    contactService: "Měření vibrací",
    cta: "Request a similar project"
  },
  {
    id: "emise-praskova-lakovna-vyduchy",
    title: "Two exhaust outlets on a powder coating line",
    operationType: "Powder coating",
    scope: "Two exhaust outlets on a powder coating line",
    output: "Measurement report with results for each outlet.",
    text: "We measured total hydrocarbons at both outlets. We also recorded exhaust air temperature, flow velocity and relative humidity at each outlet.",
    tags: ["Emissions"],
    documented: true,
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Request a similar project"
  },
  {
    id: "emise-spaliny-drevni-biomasa",
    title: "Flue gas composition in a wood-fired boiler",
    operationType: "Boiler plant",
    scope: "Flue gas composition in a wood-fired boiler",
    output: "Biomass boiler emissions report.",
    text: "We measured carbon monoxide, sulphur dioxide, nitrogen oxides and particulate matter. We also determined the oxygen content and flow parameters of the flue gas.",
    tags: ["Emissions"],
    documented: true,
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Request a similar project"
  },
  {
    id: "eia-uprava-bioplynu",
    title: "Upgrading a biogas plant",
    operationType: "Biomethane production",
    scope: "Upgrading a biogas plant",
    output: "EIA notification for a plant modification.",
    text: "In the EIA notification we described the existing plant and the proposed changes. The project covered biomethane production and injection into the gas distribution network.",
    tags: ["EIA"],
    documented: true,
    href: "/sluzby/eia-oznameni-zameru",
    contactService: "EIA a oznámení záměru",
    cta: "Request a similar project"
  },
  {
    id: "eia-upravy-staje",
    title: "Modernising a farm site",
    operationType: "Agriculture",
    scope: "Modernising a farm site",
    output: "EIA notification describing the proposed changes.",
    text: "We prepared an EIA notification for the planned modernisation of a farm. The project description included alterations to an existing livestock building.",
    tags: ["EIA"],
    documented: true,
    href: "/sluzby/eia-oznameni-zameru",
    contactService: "EIA a oznámení záměru",
    cta: "Request a similar project"
  },
  {
    id: "mikroklima-kontrola-odlitku",
    title: "Thermal conditions at foundry inspection stations",
    operationType: "Foundry",
    scope: "Thermal conditions at foundry inspection stations",
    output: "Workplace microclimate measurement report.",
    text: "We measured conditions where operators checked products with gauges. We linked each station to its press and described conditions in the break room.",
    tags: ["Microclimate"],
    documented: true,
    href: "/sluzby/mereni-mikroklimatu",
    contactService: "Měření mikroklimatu",
    cta: "Request a similar project"
  },
  {
    id: "osvetleni-uceben",
    title: "Classroom lighting in a school extension",
    operationType: "School",
    scope: "Classroom lighting in a school extension",
    output: "Classroom lighting measurement report.",
    text: "We measured classroom lighting with daylight and electric lighting together. We distinguished work surfaces from boards for which the design specified separate luminaires.",
    tags: ["Lighting"],
    documented: true,
    href: "/sluzby/mereni-osvetleni",
    contactService: "Měření osvětlení",
    cta: "Request a similar project"
  },
  {
    id: "emise-tryskaci-zarizeni",
    title: "Dust in the exhaust air from blasting equipment",
    operationType: "Blasting",
    scope: "Dust in the exhaust air from blasting equipment",
    output: "Emissions report for the blasting unit.",
    text: "We measured particulate matter in the exhaust air from a blasting unit. At the same outlet we recorded air temperature, flow velocity and relative humidity.",
    tags: ["Emissions"],
    documented: true,
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Request a similar project"
  },
  {
    id: "skoleni-chemie-smesi",
    title: "Labelling and storing mixtures",
    operationType: "Periodic training",
    scope: "Labelling and storing mixtures",
    output: "Training syllabus and knowledge test.",
    text: "We prepared practical examples for a company training course on chemicals and mixtures. The syllabus covered updating safety data sheets, labelling containers and storage. A quiz followed the topics covered.",
    tags: ["Training"],
    documented: true,
    href: "/sluzby/skoleni-chemicke-legislativy",
    contactService: "Školení chemického zákona / chemické legislativy",
    cta: "Request a similar project"
  },
  {
    id: "denni-svetlo-vystavba",
    title: "Daylight before and after a proposed development",
    operationType: "Building project",
    scope: "Daylight before and after a proposed development",
    output: "Daylight study comparing both scenarios.",
    text: "We calculated daylight factors in two rooms and compared existing conditions with the modelled situation after construction.",
    tags: ["Daylight"],
    documented: true,
    href: "/sluzby/vypocty-osvetleni",
    contactService: "Výpočty osvětlení",
    cta: "Request a similar project"
  },
  {
    id: "nepruzvucnost-strop-garaz",
    title: "Indicative sound insulation test above a garage",
    operationType: "Apartment building",
    scope: "Indicative sound insulation test above a garage",
    output: "Report on the indicative test outside the scope of accreditation.",
    text: "We tested airborne sound insulation between a garage and selected living spaces above it. This indicative measurement fell outside the scope of accreditation.",
    tags: ["Building acoustics"],
    documented: true,
    href: "/sluzby/akusticke-posudky",
    contactService: "Měření hluku a akustika",
    cta: "Request a similar project"
  },
  {
    id: "hluk-predavaci-stanice",
    title: "Heat substation noise before building approval",
    operationType: "Building heating",
    scope: "Heat substation noise before building approval",
    output: "Indoor noise measurement report for the heat substation.",
    text: "For the building approval process, we measured noise from the operating heat substation in a protected indoor space within the building.",
    tags: ["Noise"],
    documented: true,
    href: "/sluzby/mereni-hluku",
    contactService: "Měření hluku a akustika",
    cta: "Request a similar project"
  },
  {
    id: "tepelna-zatez-obsluha",
    title: "Thermal conditions for drum dryer operators",
    operationType: "Production plant",
    scope: "Thermal conditions for drum dryer operators",
    output: "Report on workplace thermal conditions and tasks during the shift.",
    text: "We measured temperatures at different heights above the floor at the drum dryers. We also recorded task duration and work clothing for the heat stress assessment.",
    tags: ["Heat stress"],
    documented: true,
    href: "/sluzby/mereni-tepelna-chladova-zatez",
    contactService: "Měření tepelné a chladové zátěže",
    cta: "Request a similar project"
  },
  {
    id: "kovy-svarecske-dymy",
    title: "Metals in welding fumes",
    operationType: "Welding shop",
    scope: "Metals in welding fumes",
    output: "Workplace air sampling and analysis report by workstation.",
    text: "Sampling covered MAG and TIG welders as well as a welding robot operator who did not weld directly. We examined the metal content of the welding fumes in the samples.",
    tags: ["Metals"],
    documented: true,
    href: "/sluzby/pracovni-prostredi",
    contactService: "Měření pracovního prostředí",
    cta: "Request a similar project"
  },
  {
    id: "prasnost-vyrobni-ukony",
    title: "Personal dust sampling by production task",
    operationType: "Manufacturing",
    scope: "Personal dust sampling by production task",
    output: "Dust measurement report for the selected tasks.",
    text: "We collected personal samples of the inhalable aerosol fraction as workers performed selected production tasks. We reported dust concentrations by task.",
    tags: ["Dust"],
    documented: true,
    href: "/sluzby/pracovni-prostredi",
    contactService: "Měření pracovního prostředí",
    cta: "Request a similar project"
  },
  {
    id: "natery-listy-odbery",
    title: "Using safety data sheets to plan personal sampling",
    operationType: "Surface treatment",
    scope: "Using safety data sheets to plan personal sampling",
    output: "List of substances monitored and personal air sampling results.",
    text: "To select substances for personal sampling, we compared safety data sheets with the labels on products in use during measurement. We included organic solvents from the coatings.",
    tags: ["Chemicals"],
    documented: true,
    href: "/sluzby/chemicke-latky",
    contactService: "Chemické látky v provozu",
    cta: "Request a similar project"
  },
  {
    id: "provozni-rad-praskova-lakovna",
    title: "Handling equipment faults in a powder coating plant",
    operationType: "Powder coating",
    scope: "Handling equipment faults in a powder coating plant",
    output: "Operating rules with procedures for abnormal conditions.",
    text: "We prepared air pollution control operating rules for a powder coating plant. Separate sections covered faults and incidents, reporting procedures and how to estimate emissions during a malfunction.",
    tags: ["Operating rules"],
    documented: true,
    href: "/sluzby/provozni-rady",
    contactService: "Provozní řády",
    cta: "Request a similar project"
  },
  {
    id: "emise-kogenerace-bioplyn",
    title: "Emissions from a biogas cogeneration unit",
    operationType: "Biogas plant",
    scope: "Emissions from a biogas cogeneration unit",
    output: "Stack emissions report for the cogeneration unit.",
    text: "We measured carbon monoxide and nitrogen oxides in the exhaust gas from the cogeneration unit. We also measured oxygen content and exhaust flow parameters.",
    tags: ["Emissions"],
    documented: true,
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Request a similar project"
  },
  {
    id: "emise-rozprachova-susarna",
    title: "Dust in the exhaust from a spray dryer",
    operationType: "Ceramics production",
    scope: "Dust in the exhaust from a spray dryer",
    output: "Emissions report including gravimetric determination of particulate matter.",
    text: "We sampled particulate matter at the exhaust outlet during spray drying of a ceramic slurry. We collected the particles on a filter and determined their mass by weighing.",
    tags: ["Emissions"],
    documented: true,
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Request a similar project"
  },
  {
    id: "emise-odsavani-pilnice",
    title: "Dust emissions from a sawmill extraction system",
    operationType: "Sawmill",
    scope: "Dust emissions from a sawmill extraction system",
    output: "Dust emissions report documenting operating conditions during sampling.",
    text: "We measured particulate matter at the outlet of the sawmill extraction system and recorded which machines were running during sampling.",
    tags: ["Emissions"],
    documented: true,
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Request a similar project"
  },
  {
    id: "zjistovaci-zemedelstvi",
    title: "Agricultural site — scoping proceedings",
    operationType: "agricultural site",
    scope: "EIA / scoping, operating and spatial context",
    output: "project notification",
    text: "We prepared supporting documentation for scoping during modernisation of cattle farming including capacity and impacts on the surroundings.",
    tags: ["EIA", "Regional authority"],
    href: "/sluzby/zjistovaci-rizeni-eia",
    contactService: "EIA a oznámení záměru",
    cta: "Request measurement / study"
  }
] as const;
