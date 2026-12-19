import type { AirCase, DutyAnswers, DutyCard } from "@/lib/air-operator-rules";

// Part A lists measurements even without specific emission limits.
// An Annex 2 match alone does not confirm the project capacity, fuel or outlet.
export function specialSpotCheck(input: AirCase, a: DutyAnswers, power?: number): DutyCard | undefined {
  let scope: string | undefined;
  let combustion = false;
  if (["1.1", "1.2", "1.3", "1.4"].includes(input.code) && (power === undefined || power >= 50_000_000) &&
      !input.gasBoiler && a.fuel !== "gas" && a.largeFuel !== "yes") {
    scope = "Spalovací zařízení s jmenovitým tepelným příkonem nejméně 50 MW, které spaluje tuhá nebo kapalná paliva. Ověřte příkon a palivo konkrétního zdroje, ne prostý součet v areálu.";
    combustion = true;
  } else if (input.code === "4.1.2") {
    scope = "Spékací pásy: nad 150 t aglomerátu/den pro železné rudy nebo koncentrát, nad 30 t aglomerátu/den při pražení rud mědi, olova či zinku, nebo při zpracování rud zlata či rtuti bez kapacitní hranice v tomto bodu.";
  } else if (["4.3.2", "4.3.3", "4.3.4"].includes(input.code)) {
    scope = "Nístějové pece s intenzifikací kyslíkem, kyslíkové konvertory nebo elektrické obloukové pece pro výrobu oceli s projektovanou kapacitou nad 2,5 t/h.";
  } else if (input.code.startsWith("4.6.")) {
    scope = "Slévárna železných kovů s projektovanou výrobní kapacitou nad 20 t/den. Ověřte kapacitu slévárny a to, kterých výduchů se měření týká.";
  } else if (input.code === "4.8.2" || input.operation2027 && ["4.8.1","4.9","4.10"].includes(input.code)) {
    scope = "Výroba nebo tavení neželezných kovů s projektovanou výrobní kapacitou nad 20 t/den.";
  } else if (input.code === "5.1.2") {
    scope = "Výroba cementářského slínku v rotační peci s projektovanou výrobní kapacitou nad 500 t/den.";
  }
  if (!scope) return;

  return {
    id: "specialSpot", label: "Zvláštní jednorázová měření", state: "review",
    headline: "Prověřte měření i pro látky bez specifického limitu",
    text: scope + " Patří-li Váš zdroj do části A přílohy č. 4 zákona, prověřte tento samostatný rozsah měření.",
    items: [
      { label: "Látky podle části A", text: "Kadmium, rtuť, olovo a arsen včetně sloučenin, PCDD/PCDF, vybrané PCB a vybrané polycyklické aromatické uhlovodíky. Přesný rozsah a vztažné podmínky stanoví předpis." },
      { label: "Odlišný interval", text: "Na tyto látky se u zdrojů v části A neuplatní pravidelný interval podle § 3 odst. 3 vyhlášky." +
        (combustion ? " U spalování uhlí platí výjimka: rtuť a její sloučeniny se měří jednou za kalendářní rok." : "") }
    ],
    sources: ["lawMeasure", "lawAnnex4Spot", "decreeAnnex4Spot"]
  };
}
