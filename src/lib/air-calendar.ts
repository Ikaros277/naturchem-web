import { isWasteCombustion } from "./air-continuous-rules";
import type { DutyAnswers, DutyCard } from "./air-operator-rules";
import { formatAirDate } from "./air-permit-context";
import { normalizeAirDate } from "./air-regulation-sources";

export type AirGoal = "permit" | "dates" | "limits" | "change" | "all";
export type CalendarInput = { last?: string; planned?: string; unchanged?: boolean; event?:string; first?:string };
export type CalendarRow = { id: string; when: string; text: string; check?: boolean };
export type PlanLanguage = "cs" | "en" | "de";
export const planText = (lang:PlanLanguage) => (cs:string,en:string,de:string) => lang==="en"?en:lang==="de"?de:cs;
export function calendarSources(lang:PlanLanguage) {
  const t = planText(lang);
  return [
  { label: t("MŽP: počítání pracovních dnů a změny termínu", "Czech Ministry: working days and rescheduling", "Tschechisches Umweltministerium: Arbeitstage und Terminänderung"), href: "https://mzp.gov.cz/system/files/2025-12/OOO-Sdeleni_ohlasovani_JME-20251223.pdf" },
  { label: t("Zákon č. 245/2000 Sb. – svátky", "Act 245/2000 – Czech holidays", "Gesetz 245/2000 – tschechische Feiertage"), href: "https://e-sbirka.gov.cz/sb/2000/245" }
];
}

// Civil dates, not instants. Only the two supported calendars (including movable holidays).
const holidays = new Set(["01-01","05-01","05-08","07-05","07-06","09-28","10-28","11-17","12-24","12-25","12-26"]);
const easter = new Set(["2026-04-03","2026-04-06","2027-03-26","2027-03-29"]);
const iso = (date: Date) => date.toISOString().slice(0,10);
function shift(day: string, days: number) {
  const d = new Date(day);
  d.setUTCDate(d.getUTCDate() + days);
  return iso(d);
}
export function afterMonths(day: string, months: number) {
  const d = new Date(day);
  const end = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth()+months+1, 0));
  end.setUTCDate(Math.min(end.getUTCDate(),d.getUTCDate()));
  return shift(iso(end), 1);
}
export function noticeBy(first: string) {
  if (!normalizeAirDate(first) || first < "2026-01-01" || first > "2027-12-31") return;
  let day = first;
  for (let count = 0; count < 5;) {
    day = shift(day,-1);
    if (day < "2026-01-01") return;
    if (![0,6].includes(new Date(day).getUTCDay()) && !holidays.has(day.slice(5)) && !easter.has(day)) count++;
  }
  // The actual filing day can also be a weekend. Neither endpoint counts.
  const due = shift(day,-1);
  return due >= "2026-01-01" ? due : undefined;
}

export function calendarMode(cards: DutyCard[], a: DutyAnswers, code: string) {
  const p = cards.find(c=>c.id === "periodic");
  const active = a.stage === "running" && a.permit === "standard" && (!a.operatingScope || a.operatingScope === "single") &&
    !cards.some(c=>["permitNext","version"].includes(c.id)) && !!code && code !== "8";
  const method = active && p?.state === "rule" ? p.period : undefined;
  const years = method === "annual" ? 1 : method === "threeYears" || method === "threeParameter" ? 3 : 0;
  const records = code !== "8" && (cards.some(c=>c.id==="records" && !!c.schedule) ||
    (active && a.operatingScope === "single" && !!method));
  return { years, records, method };
}

export function firstRegimes(code:string) {
  return code === "8" ? [] : !code ? ["regular","waste"] : [isWasteCombustion(code) ? "waste" : "regular"];
}

export function firstCheckAvailable(cards:DutyCard[],a:DutyAnswers,code:string) {
  return firstRegimes(code).length > 0 && (a.stage==="new" || a.stage==="change" || a.operatingScope==="change") &&
    !cards.some(c=>c.id==="version" || c.period==="reserveCalculation" || c.sources.includes("reserveGuidance")) &&
    cards.some(c=>c.id==="initial" || c.id==="situation" || a.operatingScope==="change" && c.id==="review");
}

export function calendarRows(cards: DutyCard[], a: DutyAnswers, code: string, year: number, today: string, input: CalendarInput, lang:PlanLanguage='cs') {
  const t = planText(lang);
  if (![2026,2027].includes(year) || !normalizeAirDate(today)) return [];
  const fmt = (date:string) => lang==="en" ? date : formatAirDate(date);
  const rows: CalendarRow[] = [];
  const { years, records, method } = calendarMode(cards,a,code);
  const last = normalizeAirDate(input.last);
  const planned = normalizeAirDate(input.planned);
  const initial = firstCheckAvailable(cards,a,code);
  const event = normalizeAirDate(input.event);
  if (initial) {
    if (!event || !firstRegimes(code).includes(input.first??"") || event.slice(0,4)!==String(year))
      rows.push({id:"first",when:t("Ověřit první měření", "Confirm the initial test", "Erstmessung prüfen"),check:true,text:t("Potvrďte, zda se na zdroj vztahuje § 3 odst. 1 nebo 2 vyhlášky č. 415/2012 Sb. Pro výpočet uveďte den spuštění nebo rozhodné změny ve zvoleném roce.", "Confirm whether Section 3(1) or (2) of Decree 415/2012 applies. Enter the date of commissioning or the relevant change in the selected year.", "Prüfen Sie, ob § 3 Abs. 1 oder 2 der Verordnung 415/2012 gilt. Geben Sie das Datum der Inbetriebnahme oder der maßgeblichen Änderung im gewählten Jahr an.")});
    else {
      const months = input.first==="waste"?3:4;
      const due=shift(afterMonths(event,months),-1);
      const later=due.slice(0,4)!==String(year);
      rows.push({id:"first",when:formatAirDate(due),check:due<today||later,
        text:t("Pro zadaný režim vychází konec lhůty ", "The period ends after ", "Die Frist endet nach ")+months+t(" měsíců od ", " months from ", " Monaten ab dem ")+fmt(event)+t(". Měření zajistěte s předstihem.", ". Arrange testing in advance.", ". Vereinbaren Sie die Messung frühzeitig.")+
          (later?t(" Lhůta zasahuje do dalšího roku. Pro další rok prověříme platná pravidla.", " The period runs into the following year. Check the rules in force then.", " Die Frist reicht ins Folgejahr. Prüfen Sie die dann geltenden Vorschriften."):"")+(due<today?t(" Datum již uplynulo. Prověřte provedení měření.", " This date has passed. Check whether testing took place.", " Das Datum ist verstrichen. Prüfen Sie, ob gemessen wurde."):"")});
      const by=noticeBy(planned || due);
      if (planned && (planned < event || planned > due || planned < today || !by)) {
        rows.push({id:"firstNotice",when:t("Prověřit termín", "Check the date", "Termin prüfen"),check:true,text:planned < event ? t("Termín měření předchází spuštění nebo změně zdroje.", "The measurement precedes commissioning or the change.", "Die Messung liegt vor der Inbetriebnahme oder Änderung.") :
          planned > due ? t("Domluvené měření vychází až po konci vypočtené lhůty. Prověřte možnost dřívějšího termínu.", "The appointment is after the calculated deadline. Arrange an earlier date.", "Der Messtermin liegt nach dem berechneten Fristende. Vereinbaren Sie einen früheren Termin.") :
          planned < today ? t("Zadaný termín měření už uplynul. Ověřte jeho provedení a ohlášení.", "The test date has passed. Check whether testing and notification took place.", "Der Termin ist verstrichen. Prüfen Sie, ob Messung und Meldung erfolgt sind.") :
          t("Pro tento termín nemáme ověřený kalendář pracovních dnů. Předstih pro ohlášení Vám upřesníme.", "Working days outside the supported calendar need individual verification. Check the notice period.", "Für diesen Termin liegt kein geprüfter Arbeitskalender vor. Prüfen Sie die Meldefrist.")});
      } else if (by && planned) {
        rows.push({id:"firstNotice",when:formatAirDate(by),check:by<today || planned.slice(0,4)!==String(year),
          text:t("Nejpozději tento den ohlaste přes ISPOP (F_OVZ_TERM_JME) začátek měření ", "Notify ISPOP (F_OVZ_TERM_JME) by this date of testing starting on ", "Melden Sie spätestens an diesem Tag über ISPOP (F_OVZ_TERM_JME) den Messbeginn am ")+fmt(planned)+t(". Mezi oběma dny ponechte pět celých pracovních dnů.", ". Allow five full working days between the two dates.", ". Dazwischen müssen fünf volle Arbeitstage liegen.")+
            (by<today?t(" Pokud jste termín ještě neohlásili, domluvte nový.", " If you have not notified ISPOP yet, arrange a new date.", " Falls noch keine Meldung erfolgt ist, vereinbaren Sie einen neuen Termin."):"")+(planned.slice(0,4)!==String(year)?t(" Rozhodují předpisy platné k datu měření.", " Check the rules in force on the test date.", " Prüfen Sie die zum Messtermin geltenden Regeln."):"")});
      } else if (by) rows.push({id:"firstNotice",when:formatAirDate(by),check:true,text:t("Toto je orientační mez pro ohlášení při měření až poslední den lhůty. Při dřívějším měření ohlaste skutečný termín dříve. Mezi ohlášením přes ISPOP a začátkem měření ponechte pět celých pracovních dnů.", "This estimate assumes testing on the last day of the period. For earlier testing, notify ISPOP earlier. Allow five full working days before testing starts.", "Diese Berechnung setzt die Messung am letzten Tag der Frist voraus. Melden Sie frühere Termine entsprechend früher über ISPOP. Lassen Sie fünf volle Arbeitstage bis zum Messbeginn frei.")});
    }
  }
  if (years) {
    const months = years === 1 ? 6 : 18;
    const valid = last && last <= today && last >= "2013-01-01" && Number(last.slice(0,4)) <= year;
    const since = valid && input.unchanged ? afterMonths(last,months) : undefined;
    const end = valid && input.unchanged ? (Number(last.slice(0,4))+years) + "-12-31" : undefined;
    if (!since || !end) rows.push({ id:"date", when:t("Doplnit údaje", "Missing details", "Angaben ergänzen"), check:true,
      text:last && !valid ? t("Zadejte skutečné datum měření od roku 2013, nejvýše dnešní den v posuzovaném nebo dřívějším roce.", "Enter the actual measurement date from 2013 onwards, no later than today or the end of the selected year.", "Geben Sie das tatsächliche Messdatum ab 2013 ein, spätestens heute und innerhalb oder vor dem gewählten Jahr.") :
      t("Pro výpočet potřebujete den posledního pravidelného měření a potvrzení stejného režimu. Pokud mezitím proběhlo jiné jednorázové měření, ověřte odstup zvlášť. Při změně zařízení nebo podmínek posuďte první měření zvlášť.", "Confirm the last periodic measurement date and unchanged conditions. If another spot test has taken place since then, check the gap separately. After a modification check the initial test requirements.", "Bestätigen Sie den letzten regulären Messtermin und unveränderte Bedingungen. Prüfen Sie den Abstand bei zwischenzeitlichen Einzelmessungen gesondert. Klären Sie nach Änderungen die Pflicht zur Erstmessung.") });
    else {
      rows.push({id:"gap",when:formatAirDate(since),text:t("Pro plánování počítejte s tímto dnem po uplynutí ", "For planning, use this date after ", "Für die Planung gilt dieser Tag nach Ablauf von ") + months + t(" měsíců od měření ", " months have elapsed since the test on ", " Monaten seit der Messung am ") + fmt(last!) + t(". Jde o minimální odstup.", ". This is the minimum gap.", ". Das ist der Mindestabstand.")});
      rows.push({id:"cycle",when:formatAirDate(end),check:end < today || end < year+"-01-01" || end > year+"-12-31",
        text:t("Konec ", "End of the ", "Ende des ") + (years===1 ? t("následujícího kalendářního roku", "following calendar year", "folgenden Kalenderjahres") : t("třetího následujícího kalendářního roku", "third following calendar year", "dritten folgenden Kalenderjahres")) +
          t(" při nezměněném režimu. ", " if conditions remain unchanged. ", " bei unveränderten Bedingungen. ") + (end < today ? t("Období již skončilo. Ověřte další protokoly a případné prodlení řešte bez odkladu.", "The period has ended. Check for later reports and address any delay immediately.", "Der Zeitraum ist abgelaufen. Prüfen Sie neuere Berichte und klären Sie mögliche Versäumnisse umgehend.") :
          end.slice(0,4) !== String(year) ? t("Výhled mimo zvolený rok. Pravidla pro příslušný rok prověříme zvlášť.", "Outside the selected year. Check the applicable rules.", "Außerhalb des gewählten Jahres. Prüfen Sie die dann geltenden Regeln.") : t("Počítejte s rezervou pro případ odstávky.", "Allow time for possible shutdowns.", "Planen Sie einen Puffer für Stillstände ein."))});
    }
    if (planned) {
      const by = noticeBy(planned);
      if (planned.slice(0,4)!==String(year) || planned < today || !by) rows.push({id:"plan",when:t("Změnit datum", "Change the date", "Datum ändern"),check:true,text:t("Vyberte budoucí měření v posuzovaném roce s dostatečným předstihem pro hlášení.", "Choose a date in the selected year and allow enough time for notification.", "Wählen Sie einen Termin im gewählten Jahr mit genügend Vorlauf für die Meldung.")});
      else {
        const conflict = since && planned < since ? t("Zvolený termín je příliš brzy po posledním měření.", "The proposed test is too soon after the last one.", "Der Abstand zur letzten Messung ist zu kurz.") :
          end && planned > end ? t("Termín je až po konci vypočteného období.", "The date falls after the calculated period.", "Der Termin liegt nach dem berechneten Zeitraum.") : "";
        if (conflict) rows.push({id:"notice",when:t("Upravit termín","Reschedule","Termin anpassen"),check:true,text:conflict});
        else rows.push({id:"notice",when:formatAirDate(by),check:by < today || !since,
          text:[ t("Nejpozději tento den ohlaste přes ISPOP (F_OVZ_TERM_JME) začátek měření ", "Notify ISPOP (F_OVZ_TERM_JME) by this date of testing starting on ", "Melden Sie spätestens an diesem Tag über ISPOP (F_OVZ_TERM_JME) den Messbeginn am ") + fmt(planned) + t(". Mezi oběma dny ponechte pět celých pracovních dnů.", ". Allow five full working days between the two dates.", ". Dazwischen müssen fünf volle Arbeitstage liegen."),
          by < today ? t("Pokud jste termín ještě neohlásili, domluvte nový.", "If you have not notified ISPOP yet, arrange a new date.", "Falls noch keine Meldung erfolgt ist, vereinbaren Sie einen neuen Termin.") : "", !since ? t("Odstup od minulého měření zatím není ověřen.", "The gap since the last test has not been verified.", "Der Abstand zur vorigen Messung ist noch ungeprüft.") : ""].filter(Boolean).join(" ")});
      }
    } else rows.push({id:"notice",when:t("Před měřením", "Before testing", "Vor der Messung"),text:t("Domluvte termín a ohlaste jej přes ISPOP. Mezi ohlášením a začátkem měření ponechte pět celých pracovních dnů.", "Arrange the date and notify ISPOP. Allow five full working days between notification and the first day of testing.", "Vereinbaren Sie den Termin und melden Sie ihn über ISPOP. Zwischen Meldung und Messbeginn müssen fünf volle Arbeitstage liegen.")});
  }
  if (method === "calculate" || method === "materialsCalculation") rows.push({id:"calc",when:t("Za rok ", "For ", "Für ")+year,text:t("Výpočet pro dotčené látky vychází z provozní evidence. Zpracujeme ho s ohledem na podmínky rozhodnutí.", "We can calculate emissions for the relevant pollutants from your operating records and account for specific permit conditions.", "Wir berechnen die Emissionen der betreffenden Stoffe anhand der Betriebsaufzeichnungen und berücksichtigen besondere Auflagen.")});
  if (method === "continuousLaw") rows.push({id:"continuous",when:t("Podle evidence ověření", "Check verification records", "Prüfnachweise"),text:t("Termíny vycházejí z posledního ověření a kalibrace systému. Rozsah a termíny platí pro konkrétní látky.", "Check the last system verification and calibration. Scope and dates depend on the pollutants.", "Prüfen Sie die letzte Kontrolle und Kalibrierung des Systems. Umfang und Termine hängen von den Stoffen ab.")});
  if (records) {
    const past = today > year+"-03-31";
    if (past) rows.push({id:"spePrior",when:"31. 3. "+year,check:true,text:
      t("Pokud jste měli ohlašovací povinnost za rok ", "If reporting was required for ", "Bei Meldepflicht für ")+(year-1)+
      t(", ověřte v ISPOP přijetí souhrnné provozní evidence. Chybějící hlášení řešte bez odkladu.", ", check receipt of the annual operating summary in ISPOP. Address any missing filing immediately.", " prüfen Sie den Eingang der Jahresmeldung in ISPOP. Klären Sie fehlende Meldungen umgehend.")});
    const filingYear = past ? year+1 : year;
    rows.push({id:"spe",check:filingYear>2027,when:"31. 3. "+filingYear,text:t("Pokud jste měli za rok ", "If you were required to report for ", "Falls für das Jahr ")+(filingYear-1)+t(" ohlašovací povinnost, podejte souhrnnou provozní evidenci přes ISPOP (F_OVZ_SPE). Pro vojenské objekty platí výjimka podle § 17 odst. 3 písm. c).", ", submit the annual operating summary via ISPOP (F_OVZ_SPE). Check the military facility exception under Section 17(3)(c).", " eine Meldepflicht bestand, übermitteln Sie die Zusammenfassung der Betriebsdaten über ISPOP (F_OVZ_SPE). Prüfen Sie die Ausnahme für Militäreinrichtungen nach § 17 Abs. 3 Buchst. c.") + (filingYear>2027?t(" Výhled – ověřte předpisy pro rok podání.", " Forecast only. Check the rules in force for the filing year.", " Vorschau. Prüfen Sie die im Meldejahr geltenden Vorschriften."):"")});
  }
  function order(r: CalendarRow) {
    const parts = /^(\d+)\. (\d+)\. (\d{4})$/.exec(r.when);
    return parts ? Number(parts[3])*10000+Number(parts[2])*100+Number(parts[1]) : 0;
  }
  return rows.sort((a,b)=>order(a)-order(b)).map(row => {
    if (lang === "cs" || !order(row)) return row;
    const date=String(order(row));
    return {...row,when:lang==="en" ? date.slice(0,4)+"-"+date.slice(4,6)+"-"+date.slice(6) :
      date.slice(6)+"."+date.slice(4,6)+"."+date.slice(0,4)};
  });
}
