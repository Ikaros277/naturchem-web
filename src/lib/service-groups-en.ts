export type ServiceGroupItem = {
  title: string;
  href: string;
  text: string;
};

export type ServiceGroup = {
  id: string;
  title: string;
  /** What the group covers and how customers use it. */
  intro: string;
  items: ServiceGroupItem[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "mericke-sluzby",
    title: "Accredited and authorised measurements",
    intro:
      "Field measurements of emissions, noise and workplace conditions, with reports for operations and authorities.",
    items: [
      {
        title: "Workplace environment measurements",
        href: "/sluzby/pracovni-prostredi",
        text: "We measure dust, chemical exposure, noise, microclimate, lighting and vibration for work categorisation or the Czech public health authority (KHS)."
      },
      {
        title: "Heat and cold stress measurement",
        href: "/sluzby/mereni-tepelna-chladova-zatez",
        text: "We assess heat or cold exposure in relation to the work and the time workers spend in those conditions."
      },
      {
        title: "Diisocyanate measurement (MDI, TDI, HDI)",
        href: "/sluzby/mereni-diisokyanatu",
        text: "We assess exposure when people work with polyurethane foams, coatings and adhesives, using personal or stationary samples as appropriate."
      },
      {
        title: "Noise measurement and acoustics",
        href: "/sluzby/mereni-hluku",
        text: "We measure noise from equipment, at workstations and around industrial sites."
      },
      {
        title: "Emission measurements from stationary sources",
        href: "/sluzby/mereni-emisi",
        text: "We measure emissions from boilers, paint shops, cogeneration units and process exhausts. The substances measured depend on the source."
      },
      {
        title: "Vibration measurements",
        href: "/sluzby/mereni-vibraci",
        text: "We measure vibration from hand tools and vehicles. The results can support work categorisation and occupational safety decisions."
      },
      {
        title: "Lighting measurements",
        href: "/sluzby/mereni-osvetleni",
        text: "We measure indoor and outdoor workplace lighting and provide reports for the relevant Czech approval or assessment."
      },
      {
        title: "Microclimate measurements",
        href: "/sluzby/mereni-mikroklimatu",
        text: "Temperature, humidity and air flow at workplaces."
      }
    ]
  },
  {
    id: "studie-vypocty",
    title: "Studies, calculations and modelling",
    intro:
      "Dispersion, noise and lighting studies for construction projects and changes to existing operations.",
    items: [
      {
        title: "Dispersion studies",
        href: "/sluzby/rozptylove-studie",
        text: "We calculate how a new or altered source will affect air quality nearby and can compare operating scenarios."
      },
      {
        title: "Noise studies",
        href: "/sluzby/hlukove-studie",
        text: "We predict how noise from equipment, industrial sites or traffic will affect the surroundings."
      },
      {
        title: "Acoustic reports",
        href: "/sluzby/akusticke-posudky",
        text: "We assess noise from plant rooms and equipment within buildings and recommend measures where the assessment calls for them."
      },
      {
        title: "Lighting calculations",
        href: "/sluzby/vypocty-osvetleni",
        text: "Compare lighting layouts and daylight from windows and rooflights at workstations."
      },
      {
        title: "Modelling calculations",
        href: "/sluzby/modelove-vypocty",
        text: "We model how the location of equipment and different operating scenarios affect air quality and noise."
      },
      {
        title: "Immission and noise impacts of projects",
        href: "/sluzby/imisni-dopady",
        text: "We assess air quality and noise for the same project scenario so the findings can be considered together."
      }
    ]
  },
  {
    id: "povolovaci-podklady",
    title: "Permitting and official documentation",
    intro:
      "Expert reports, operating rules and documentation for source permits and integrated permits.",
    items: [
      {
        title: "Expert reports",
        href: "/sluzby/odborne-posudky",
        text: "We prepare expert reports under the Czech Air Protection Act for new sources and changes to existing equipment."
      },
      {
        title: "Operating rules",
        href: "/sluzby/provozni-rady",
        text: "We draft operating rules for air pollution sources or update existing rules to reflect how the site now works."
      },
      {
        title: "Source operating permit",
        href: "/sluzby/povoleni-provozu",
        text: "We prepare the application and supporting documents for a new or amended operating permit and can submit them on your behalf."
      },
      {
        title: "IPPC and permit changes",
        href: "/sluzby/ippc-integrovana-povoleni",
        text: "We prepare the application and technical appendices for an integrated permit or amendment and can file them on your behalf."
      }
    ]
  },
  {
    id: "eia-investice",
    title: "EIA and investment preparation",
    intro:
      "Project notifications and technical appendices for environmental impact assessment.",
    items: [
      {
        title: "EIA and project notification",
        href: "/sluzby/eia-oznameni-zameru",
        text: "We prepare the Czech EIA project notification and coordinate the technical appendices."
      },
      {
        title: "EIA scoping",
        href: "/sluzby/zjistovaci-rizeni-eia",
        text: "We prepare the technical assessments that the EIA consultant needs during the initial procedure."
      },
      {
        title: "Technical appendices for investors",
        href: "/sluzby/technicke-prilohy",
        text: "We prepare appendices on dispersion, noise, traffic and emissions using the operating plans for the project."
      }
    ]
  },
  {
    id: "evidence-reporting",
    title: "Operating records, reporting and legislative support",
    intro:
      "ISPOP reporting, operating records and greenhouse gas emission calculations.",
    items: [
      {
        title: "ISPOP and integrated pollution reporting records",
        href: "/sluzby/ispop",
        text: "We check operating records and compile the report. With your authorisation, we can file it in ISPOP."
      },
      {
        title: "GHG and greenhouse gases",
        href: "/sluzby/ghg-overovani",
        text: "We check emissions data and prepare the calculations and documentation needed for greenhouse gas reporting."
      },
      {
        title: "Chemical substances in operations",
        href: "/sluzby/chemicke-latky",
        text: "We review storage, labelling and safety data sheets for chemicals you use in production."
      }
    ]
  },
  {
    id: "skoleni-podpora",
    title: "Training and specialist support",
    intro:
      "Chemical legislation training, safety data sheets, labelling and storage.",
    items: [
      {
        title: "Chemical legislation training",
        href: "/sluzby/skoleni-chemicke-legislativy",
        text: "Training uses the substances and mixtures your staff handles to explain the rules that apply to their work."
      },
      {
        title: "Safety data sheets and labelling",
        href: "/sluzby/bezpecnostni-listy",
        text: "We write new safety data sheets, revise existing ones and check what information belongs on the label."
      }
    ]
  }
];
