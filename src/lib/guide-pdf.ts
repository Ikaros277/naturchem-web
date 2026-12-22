import pdfMake from "pdfmake/build/pdfmake";
import fonts from "pdfmake/build/vfs_fonts";
import type { Content, TDocumentDefinitions } from "pdfmake/interfaces";
import type { GuideDocument } from "@/components/GuidePdf";
import { company } from "@/lib/site";

pdfMake.addVirtualFileSystem(fonts);

const copy = {
  cs: ["Průvodce povinnostmi", "Vaše odpovědi", "Předpisy a další zdroje", "Výsledek je orientační. Pro Váš případ rozhodují platné předpisy a podmínky vydaných rozhodnutí."],
  en: ["Guide to your obligations", "Your answers", "References", "For guidance only. The applicable legislation and conditions of official decisions govern your case."],
  de: ["Wegweiser zu Ihren Pflichten", "Ihre Antworten", "Quellen", "Dieses Ergebnis dient der Orientierung. Maßgeblich sind die geltenden Vorschriften und die Bedingungen der erteilten Bescheide."]
};

export function createGuidePdf(report: GuideDocument) {
  const [guide, answers, references, scope] = copy[report.locale];
  const navy = "#122e45", green = "#216b55";
  const blocks: Content[] = [];
  if (report.ruleLabel) blocks.push({
    unbreakable: true, stack: [{ text: report.ruleLabel, style: "section" }, { text: report.rule }]
  });
  report.duties?.forEach(([name, text], index) => {
    blocks.push({ unbreakable: true, stack: [
      ...(index === 0 && report.dutiesTitle ? [{ text: report.dutiesTitle, style: "section" }] : []),
      { text: [{ text: name + ": ", bold: true }, text], marginTop: 4 }
    ] });
  });
  for (const [heading, text] of report.sections) {
    if (!text) continue;
    blocks.push({ unbreakable: true, stack: [{ text: heading, style: "section" }, { text }] });
  }
  if (report.choices.length) blocks.push({ unbreakable: true, stack: [
    { text: answers, style: "section" }, { text: report.choices.join("  /  "), style: "muted" }
  ] });
  const disclaimer = { text: scope, style: "muted", marginTop: 16 };
  if (report.links.length) blocks.push({ unbreakable: true, stack: [
    { text: references, style: "section" },
    { text: report.links.flatMap(({label, href}, i) => [
      { text: i ? "   /   " : "" },
      { text: label, link: href, color: green, decoration: "underline" as const }
    ]), fontSize: 9 },
    disclaimer
  ] });
  else blocks.push(disclaimer);
  const doc: TDocumentDefinitions = {
    info: { title: report.title, author: company.name },
    pageSize: "A4", pageMargins: [44, 66, 44, 56],
    defaultStyle: { fontSize: 10.5, lineHeight: 1.17, color: navy },
    styles: {
      section: { fontSize: 12, bold: true, color: green, margin: [0, 10, 0, 3] },
      muted: { fontSize: 9.5, color: "#41586a" }
    },
    header: { margin: [44, 26, 44, 0], columns: [
      { text: "NATURCHEM", bold: true, color: green, fontSize: 15 },
      { text: guide, alignment: "right", style: "muted" }
    ] },
    footer: (page, count) => ({ margin: [44, 14, 44, 0], style: "muted", columns: [
      { text: company.web + "     " + company.email, width: "*" },
      { text: page + " / " + count, alignment: "right", width: "auto" }
    ] }),
    content: [
      { text: report.period, style: "muted" },
      { text: report.title, fontSize: 20, bold: true, margin: [0, 5, 0, 8] },
      { table: { widths: ["*"], body: [[{ fillColor: "#ebf5f0", margin: 8, stack: [
        { text: report.answer, bold: true, fontSize: 13 }, { text: report.lead ?? report.rule, marginTop: 4 }
      ] }]] }, layout: "noBorders" },
      ...blocks
    ]
  };
  return pdfMake.createPdf(doc);
}
