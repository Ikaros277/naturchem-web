// Příloha 2 část II body 2 a 3; samostatný zdroj bez součtu, rok 2027.
// The transitional rules below apply only within the 2027 operating assessment.
import type { DutyAnswers, DutyQuestion } from "./air-operator-rules";

export function heatQuestion(code: string, a: DutyAnswers, w: number): DutyQuestion | undefined {
  const ask = (field: "airHeating" | "gridDrive" | "districtHeat" | "fuel" | "group27" | "item27" | "band27", title: string, help: string, labels: string[]): DutyQuestion => ({
    field,
    title,
    help,
    options: [...labels.map((label, i) => ({ label, value: String(i) })), { label: "Jiný režim nebo nevím", value: "unknown" }],
    helpSource: "decreeCombustion",
  });
  if (code === "1.4" && !a.band27)
    return ask(
      "band27",
      "Platí pro zařízení § 13 vyhlášky?",
      "Zkontrolujte výjimky, zejména přímý ohřev materiálu, sušení a dopalování. Nejde o motor ani turbínu.",
      ["Ano, spadá pod § 13", "Ne, jde o výjimku"],
    );
  if (code === "1.4" && a.band27 === "0" && !a.airHeating)
    return ask("airHeating", "Jak ohříváte vzduch nebo jiné plynné médium?",
      "Rozhoduje kontakt se spalinami. Přímý ohřev předmětů nebo materiálu spalinami patří mezi výjimky § 13.",
      ["Spaliny se mísí se vzduchem a směs vytápí prostor", "Výměníkem bez kontaktu se spalinami, které odcházejí samostatně komínem"]);
  if (code === "1.4" && a.airHeating === "unknown") return;
  if (code === "1.3" && !a.gridDrive)
    return ask("gridDrive", "Pohání turbína kompresor nezbytný pro bezpečnost vnitrostátní plynárenské přepravní soustavy?",
      "U takového pohonu zkontrolujte i den uvedení do provozu. Přechodné ustanovení zahrnuje také 20. prosinec 2018.",
      ["Ne, případně byla uvedena do provozu po 20. prosinci 2018", "Ano, uvedena do provozu nejpozději 20. prosince 2018"]);
  if (w > 5000000 && a.age === "older" && !a.districtHeat)
    return ask("districtHeat", "Dodáváte alespoň 50 % užitného tepla do veřejné sítě dálkového vytápění?",
      "Započítejte dodávky páry, teplé nebo horké vody. Rozhoduje klouzavý průměr za pět let.",
      ["Ne, podíl je nižší nebo teplo do sítě nedodáváme", "Ano, alespoň 50 %"]);
  if (!a.fuel) return;
  if (a.fuel === "fluid" && !a.group27)
    return ask("group27", "Jaké je konkrétní palivo?", "Posuzujeme jediné palivo, nikoli směs.", [
      "Bioplyn mimo skládkový plyn",
      "Jiný plyn mimo zemní, skládkový a nízkovýhřevný hutní",
      "Kapalné palivo mimo plynový a těžký topný olej i podobná paliva",
      "Těžký topný olej",
      "Skládkový plyn",
    ]);
  if (a.fuel === "solid" && !a.group27)
    return ask(
      "group27",
      "Které pevné palivo spalujete?",
      "U biomasy ověřte její vymezení podle § 2 a u lepeného či ošetřeného dřeva také § 14.",
      ["Jiné pevné palivo než biomasa", "Pouze dřevní biomasa", "Sláma", "Jiná biomasa"],
    );
  if (a.fuel === "solid" && a.group27 && ["1", "2", "3"].includes(a.group27) && w > 5000000 && !a.item27)
    return ask("item27", "Jde o výlisky z biomasy?", "Forma paliva může měnit limit CO.", ["Ano", "Ne"]);
  if (code === "1.2" && a.fuel === "gas" && w >= 1000000 && a.age === "newer" && !a.item27)
    return ask("item27", "Je motor dvoupalivový?", "Zde posuzujete provoz výhradně na zemní plyn.", [
      "Ne, jednopalivový",
      "Ano, dvoupalivový",
    ]);
  if (code === "1.3" && !a.item27)
    return ask("item27", "Jaké je zatížení turbíny?", "Zatížení ovlivní použitelnost limitu NOₓ.", ["Alespoň 70 %", "Pod 70 %"]);
}

// Annex 2, Part II, introductory paragraphs and Decree 398/2025, Art. II.
// Keep intervals separate: an exception to the limit table is not an exemption from monitoring.
export function heatReview(code: string, a: DutyAnswers, w: number) {
  if (w <= 300000 || w >= 50000000) return;
  if (code === "1.4" && a.band27 === "0") {
    if (!["0","1"].includes(a.airHeating ?? ""))
      return "Zjistěte, zda se spaliny mísí s vytápěcím vzduchem, nebo odcházejí odděleně za výměníkem. Bez tohoto údaje nelze zvolit vztažný kyslík.";
    if (a.airHeating === "1" && w <= 5000000 && a.age === "older")
      return "U tohoto nepřímého ohřevu do 5 MW včetně před 20. prosincem 2018 se tabulka 3.1.2 použije až od 1. ledna 2030. Pro rok 2027 prověřte použitelnost tabulky 2.1.2 a podmínky povolení.";
  }
  if (code === "1.2" && a.fuel === "fluid" && a.group27 === "4" && w <= 5000000)
    return "U motoru do 5 MW včetně na skládkový plyn ověřte typ motoru a datum zahájení stavby nebo přestavby. Do konce roku 2029 platí podle čl. II bodu 3 vyhlášky č. 398/2025 Sb. tabulka 1.2.2.";
  if (code === "1.3" && (a.gridDrive !== "0" || (w > 5000000 && a.age !== "newer")))
    return "U turbíny nad 5 MW před 20. prosincem 2018 a u vybraných pohonů plynových kompresorů zkontrolujte čl. II bod 2 vyhlášky č. 398/2025 Sb. Pokud se na zdroj vztahuje, použijte do konce roku 2029 tabulku 1.3.2.";
  if (w > 5000000 && a.age === "older" && a.districtHeat !== "0")
    return "Ověřte pětiletý podíl dodávek užitného tepla do veřejné sítě. Při splnění čl. II bodu 1 vyhlášky č. 398/2025 Sb. platí do konce roku 2029 tabulky 2.1.2, 2.2.2 nebo 2.3.2. Limit SO₂ nesmí překročit 1 100 mg/m³.";
}

export function thermalLimits(code: string, a: DutyAnswers, w: number) {
  if (heatReview(code,a,w)) return;
  if (
    !(w > 300000 && w < 50000000) ||
    !["ordinary", "reserve"].includes(a.use ?? "") ||
    (code === "1.4" && a.band27 !== "0") ||
    (a.use === "reserve" && ["1.2", "1.3"].includes(code) && !["over","exact"].includes(a.hours300 ?? ""))
  )
    return;
  const limited = a.hours500 === "within",
    fresh = a.age === "newer",
    small = w < 1000000,
    medium = w <= 5000000,
    twenty = w <= 20000000;
  if (!limited && (a.hours500 !== "over" || (!fresh && a.age !== "older"))) return;
  const solid = a.fuel === "solid",
    gas = a.fuel === "gas",
    oil = a.fuel === "diesel",
    other = a.fuel === "fluid";
  if ((!gas && !solid && !oil && !other) || ((solid || other) && !/^[0-3]$/.test(a.group27 ?? ""))) return;
  const liquid = oil || (other && ["2", "3"].includes(a.group27 ?? "")),
    heavy = other && a.group27 === "3",
    bio = other && a.group27 === "0";
  const biomass = solid && a.group27 !== "0";
  const result = (section: string, oxygen: number, nox: number, co: number, dust?: number, so2?: number, note = "") => ({
    headline: [so2 && "SO₂ " + so2, nox && "NOₓ " + nox, dust && "TZL " + dust, "CO " + co].filter(Boolean).join(", ") + " mg/m³",
    text:
      "Příloha č. 2, tabulka " +
      (limited ? "2." + section + ".2" : "3." + section + (fresh ? ".1" : ".2")) +
      ". Normální stavové podmínky, suchý plyn, referenční O₂ " +
      (code === "1.4" && a.airHeating === "0" ? 17 : oxygen) +
      " %. " +
      note,
  });
  if (code === "1.2" && !solid) {
    if (limited)
      return result(
        "2",
        5,
        liquid ? 400 : 500,
        liquid ? 450 : 650,
        undefined,
        undefined,
        liquid && !small ? "Navíc TZL " + (medium ? 50 : 20) + " mg/m³ ve vlhkém plynu." : "",
      );
    if (gas && fresh && !small && !["0", "1"].includes(a.item27 ?? "")) return;
    if (liquid)
      return result(
        "2",
        5,
        400,
        450,
        oil || small ? undefined : (fresh ? w < 5000000 : twenty) ? 50 : 20,
        oil || small ? undefined : 320,
        !small ? "Při porovnání s tabulkou 2.2.2 posuďte také TZL ve vlhkém plynu, " + (medium ? 50 : 20) + " mg/m³." : "",
      );
    if (gas && fresh && !small && a.item27 === "1")
      return result(
        "2",
        5,
        500,
        650,
        undefined,
        undefined,
        "Poznámka 3 uvádí 507 mg/m³ pro NOₓ, ale srovnávací tabulka 2.2.2 uvádí přísnější hodnotu 500 mg/m³. Ověřte v rozhodnutí.",
      );
    return result(
      "2",
      5,
      gas && fresh && !small ? 253 : 500,
      650,
      undefined,
      gas || small ? undefined : bio ? (fresh ? 107 : 160) : 40,
    );
  }
  if (code === "1.3" && !solid && ["0", "1"].includes(a.item27 ?? "")) {
    const nox = small ? (liquid ? 300 : 250) : limited ? (liquid ? 300 : 50) : liquid ? (fresh ? 75 : 200) : 50;
    return result(
      "3",
      15,
      a.item27 === "1" ? 0 : nox,
      100,
      limited || small || !liquid || oil ? undefined : (fresh ? medium : twenty) ? 20 : 10,
      limited || small || gas || oil ? undefined : liquid ? 120 : bio ? (fresh ? 40 : 60) : 15,
      (a.item27 === "1" ? "Pod 70 % zatížení se tabulkový limit NOₓ neuplatní. " : "") +
        (a.item27 === "0" && !limited && !small && fresh && other && !liquid ? "U NOₓ porovnáno s přísnější tabulkou 2.3.2." : ""),
    );
  }
  if (!["1.1", "1.4"].includes(code)) return;
  if (solid) {
    const oxygen = biomass ? 11 : 6;
    if (small) return result("1", oxygen, 600, 400, 100);
    if (biomass && !medium && !["0", "1"].includes(a.item27 ?? "")) return;
    if (limited)
      return result(
        "1",
        oxygen,
        500,
        medium ? 500 : biomass && a.item27 === "1" ? 500 : 300,
        medium ? 50 : 30,
        undefined,
        medium ? "" : "V tabulce 2.1.2 je poznámka 1 u SO₂ zrušena. Ověřte použitelný limit pro konkrétní palivo a provoz.",
      );
    if (!biomass)
      return result(
        "1",
        6,
        fresh && !medium ? 300 : 500,
        medium ? 500 : 300,
        medium ? 50 : fresh && !twenty ? 20 : 30,
        fresh ? 400 : medium ? undefined : twenty ? 1100 : 400,
      );
    return result(
      "1",
      11,
      fresh ? (medium ? 333 : 200) : 433,
      medium || a.item27 === "1" ? 500 : 300,
      medium ? 33 : fresh ? (twenty ? 20 : 13) : twenty ? 33 : 20,
      a.group27 === "1" || (!fresh && medium) ? undefined : !fresh && a.group27 === "2" ? 200 : 133,
      !medium ? "U CO posuďte i případnou přísnější hodnotu tabulky 2.1.2." : "",
    );
  }
  if (liquid)
    return result(
      "1",
      3,
      heavy && !small && (limited || !fresh) ? 450 : 200,
      80,
      small ? undefined : limited ? (medium ? 50 : 30) : oil ? undefined : medium ? 50 : fresh ? 20 : 30,
      limited
        ? !medium && heavy
          ? 1500
          : undefined
        : oil || small || (!fresh && medium)
          ? undefined
          : !fresh && heavy && twenty
            ? 850
            : 350,
    );
  return result(
    "1",
    3,
    100,
    50,
    undefined,
    gas || small || limited || (!fresh && medium) ? undefined : bio ? (fresh ? 100 : 170) : 35,
    limited || !fresh || small || !gas
      ? "Pro NOₓ ověřte podmínky výjimky při prokázané technické nedosažitelnosti s nízkoemisními hořáky."
      : "",
  );
}

export function largeQuestion(a: DutyAnswers): DutyQuestion | undefined {
  const ask = (
    field: "regime27" | "group27" | "item27" | "band27",
    title: string,
    help: string,
    labels: string[],
  ): DutyQuestion => ({
    field,
    title,
    help,
    options: [...labels.map((label, i) => ({ label, value: String(i) })), { label: "Výjimka nebo nevím", value: "unknown" }],
    helpSource: "decreeCombustion",
  });
  if (a.individualCombustion !== "yes" || !["yes", "no"].includes(a.largeFuel ?? "")) return;
  if (!a.regime27)
    return ask(
      "regime27",
      "Do kterého období patří zdroj?",
      "Ověřte úplnou žádost o první povolení, datum spuštění a změny s možným dopadem na životní prostředí podle § 14.",
      [
        "Žádost před 7. 1. 2013, spuštění nejpozději 7. 1. 2014, bez takové změny",
        "Pozdější žádost nebo spuštění, případně změna podle § 14 odst. 2",
      ],
    );
  if (!["0", "1"].includes(a.regime27)) return;
  if (!a.band27)
    return ask(
      "band27",
      "Platí běžný režim tabulky " + (Number(a.regime27) + 1) + "?",
      "Vylučte výjimky v poznámkách, zálohu, kombinaci paliv, odsíření místo limitu a zvláštní účinnosti turbíny. U staršího režimu ověřte také 1 500 hodin za rok v pětiletém průměru. U turbíny musí zatížení překročit 70 %.",
      ["Ano, bez výjimek a zvláštních poznámek"],
    );
  if (a.band27 !== "0" || a.largeFuel === "yes") return;
  if (!a.group27)
    return ask(
      "group27",
      "Jaký druh paliva používáte?",
      "Jediné palivo. Zvláštní průmyslové plyny posuďte podle samostatných řádků.",
      ["Pevné palivo", "Kapalné palivo", "Jiný plyn"],
    );
  if (!a.item27 && a.group27 === "0")
    return ask("item27", "Které pevné palivo?", "Mimo zvláštní případy fluidního lože.", [
      "Běžné pevné palivo mimo následující možnosti",
      "Biomasa",
      "Rašelina",
      "Práškové hnědé uhlí",
    ]);
  if (!a.item27 && a.group27 === "2")
    return ask("item27", "Který plyn spalujete?", "U rafinérských zbytků vylučte výjimku podle poznámky 2 tabulky 1.", [
      "Obecné plynné palivo",
      "Zkapalněný plyn",
      "Koksárenský plyn",
      "Vysokopecní plyn",
      "Plyn ze zplyňování rafinérských zbytků",
    ]);
}

export function largeLimits(code: string, a: DutyAnswers, w: number) {
  if (
    w < 50000000 ||
    a.individualCombustion !== "yes" ||
    a.band27 !== "0" ||
    a.backupLarge === "yes" ||
    (w < 100000000 && a.backupLarge !== "no") ||
    !["0", "1"].includes(a.regime27 ?? "") ||
    !["yes", "no"].includes(a.largeFuel ?? "")
  )
    return;
  const old = a.regime27 === "0",
    i = w <= 100000000 ? 0 : w <= 300000000 ? 1 : 2;
  const engine = code === "1.2",
    turbine = code === "1.3",
    natural = a.largeFuel === "yes";
  const result = (o: number, s: number, n: number, d: number, c: number) => ({
    headline: [s && "SO₂ " + s, "NOₓ " + n, d && "TZL " + d, "CO " + c].filter(Boolean).join(", ") + " mg/m³",
    text:
      "Příloha č. 2, část I, tabulka " +
      (old ? 1 : 2) +
      ". Suchý plyn za normálních podmínek, O₂ " +
      o +
      " %. Výhradně běžný řádek bez výjimek. U integrovaného povolení zkontrolujte také individuální podmínky a závěry o BAT.",
  });
  if (natural || (a.group27 === "2" && a.item27 === "0")) {
    if (engine || turbine)
      return result(15, 0, turbine ? (old && !natural ? 120 : 50) : old ? (natural ? 100 : 200) : 75, 0, 100);
    return result(3, 35, old && !natural ? 200 : 100, 5, 100);
  }
  if (engine || turbine) return;
  if (a.group27 === "2") {
    if (a.item27 === "1") return result(3, 5, old ? 200 : [300, 150, 150][i], 5, old ? 100 : 175);
    if (a.item27 === "2") return result(3, 400, old ? 200 : 100, 30, 100);
    if (a.item27 === "3") return result(3, 200, old ? 200 : 100, 10, 100);
    if (a.item27 === "4") return result(3, 35, old ? 200 : 100, 5, 100);
  }
  if (a.group27 === "1")
    return old
      ? result(3, [350, 250, 200][i], [450, 200, 150][i], [30, 25, 20][i], 175)
      : result(3, [350, 200, 150][i], [300, 150, 100][i], [20, 20, 10][i], 175);
  if (a.group27 !== "0") return;
  if (a.item27 === "1" || a.item27 === "2")
    return result(
      6,
      a.item27 === "2" ? [300, 300, old ? 200 : 150][i] : [200, 200, old ? 200 : 150][i],
      (old ? [300, 250, 200] : [250, 200, 150])[i],
      old && i === 0 ? 30 : 20,
      250,
    );
  if (a.item27 === "0" || a.item27 === "3") {
    const brown = a.item27 === "3";
    return old
      ? result(6, [400, 250, 200][i], [brown ? 450 : 300, 200, 200][i], [30, 25, 20][i], 250)
      : result(6, [400, 200, 150][i], [brown ? 400 : 300, 200, brown ? 200 : 150][i], [20, 20, 10][i], 250);
  }
}
