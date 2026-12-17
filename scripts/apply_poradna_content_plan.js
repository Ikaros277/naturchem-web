/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * Local content plan: multi-topic retagging, new scheduled articles,
 * and a 2027 calendar with >= 4 days between consecutive publications.
 */
const fs = require("node:fs");
const path = require("node:path");
const matter = require("gray-matter");

const root = path.resolve(__dirname, "..");
const articlesDir = path.join(root, "content", "articles");
const enDir = path.join(root, "content", "articles-en");
const deDir = path.join(root, "content", "articles-de");

const TOPIC_EN = {
  Emise: "Emissions",
  "Rozptylové studie": "Dispersion studies",
  "Hluk a vibrace": "Noise and vibration",
  "Pracovní prostředí": "Workplace environment",
  "Prašnost a deponie": "Dust and landfills",
  "EIA a povolování": "EIA and permitting",
  "KHS, ČIŽP a úřady": "Public health, environment agency and authorities",
  "Provozní praxe pro ekology": "Operational practice for environmental managers",
  Legislativa: "Legislation",
  "Chemická legislativa": "Chemical legislation"
};
const TOPIC_DE = {
  Emise: "Emissionen",
  "Rozptylové studie": "Ausbreitungsstudien",
  "Hluk a vibrace": "Lärm und Vibration",
  "Pracovní prostředí": "Arbeitsumgebung",
  "Prašnost a deponie": "Staub und Deponien",
  "EIA a povolování": "UVP und Genehmigung",
  "KHS, ČIŽP a úřady": "Gesundheitsämter, Umweltagentur und Behörden",
  "Provozní praxe pro ekology": "Betriebspraxis für Umweltmanager",
  Legislativa: "Gesetzgebung",
  "Chemická legislativa": "Chemikaliengesetzgebung"
};

/** slug -> Czech topics (first = primary) */
const RETAG = {
  "deponie-materialu-v-arealu-povoleni-rozptylova-studie-odborny-posudek": ["Prašnost a deponie", "EIA a povolování", "Rozptylové studie"],
  "manipulace-se-sypkymi-materialy-kod-12-1-deponie-povoleni": ["Prašnost a deponie", "Emise", "EIA a povolování"],
  "protiprasna-opatreni-na-stavbe-dokumentace-urad": ["Prašnost a deponie", "KHS, ČIŽP a úřady", "Legislativa"],
  "skladky-ovzdusi-povinnosti-2027": ["Prašnost a deponie", "Emise", "Legislativa"],
  "projekt-aramis-emisni-faktory-metodiky-ochrana-ovzdusi": ["Prašnost a deponie", "Emise", "Legislativa"],
  "recyklacni-stredisko-stavebnich-odpadu-hluk-prach-doprava-a-eia": ["Prašnost a deponie", "Hluk a vibrace", "EIA a povolování"],
  "drevozpracujici-provoz-prach-piliny-odsavani-hluk-a-povoleni-zdroje": ["Prašnost a deponie", "Hluk a vibrace", "Emise"],
  "brouseni-kovu-plastu-emisni-limit-2028": ["Emise", "Prašnost a deponie"],
  "nove-metodicke-vyklady-mzp-k-dopovolovanym-zdrojum-co-ma-provozovatel-zkontrolovat": ["Emise", "Prašnost a deponie", "Legislativa"],
  "institut-minimalni-vzdalenosti-ochrana-ovzdusi": ["Legislativa", "Prašnost a deponie"],
  "kontrola-cizp-ovzdusi": ["KHS, ČIŽP a úřady", "Legislativa", "Emise"],
  "vyzva-khs-mereni-pracovniho-prostredi": ["KHS, ČIŽP a úřady", "Pracovní prostředí"],
  "kolaudace-vyrobni-haly-provozovny-khs-mereni": ["KHS, ČIŽP a úřady", "Pracovní prostředí"],
  "mereni-pracovniho-prostredi-kdy-ho-muze-pozadovat-khs": ["KHS, ČIŽP a úřady", "Pracovní prostředí"],
  "mereni-osvetleni-pracoviste-khs-kolaudace": ["KHS, ČIŽP a úřady", "Pracovní prostředí"],
  "kdy-muze-urad-pozadovat-odborny-posudek-i-u-zmeny-stavajiciho-zdroje": ["KHS, ČIŽP a úřady", "EIA a povolování"],
  "kategorizace-praci-jake-mereni-je-potreba-jako-podklad": ["Pracovní prostředí", "KHS, ČIŽP a úřady"],
  "diisokyanaty-expozicni-limity-duben-2026": ["Pracovní prostředí", "Chemická legislativa", "KHS, ČIŽP a úřady"],
  "chyby-souhrnna-provozni-evidence": ["Provozní praxe pro ekology", "Legislativa"],
  "souhrnna-provozni-evidence-2026-co-musi-provozovatel-zkontrolovat-pred-odeslanim": ["Provozní praxe pro ekology", "Legislativa"],
  "souhrnna-provozni-evidence-ispop-prvni-podani": ["Provozní praxe pro ekology", "Legislativa"],
  "podani-ispop-za-firmu-zmocneni-podklady": ["Provozní praxe pro ekology", "Legislativa"],
  "ispop-u-jednorazoveho-mereni-emisi-co-musi-zajistit-provozovatel-a-co-autorizovana-osoba": ["Provozní praxe pro ekology", "Emise"],
  "elektronicke-oznamovani-mereni-emisi-a-predavani-protokolu-prakticky-dopad-na-provozovatele": ["Provozní praxe pro ekology", "Emise", "Legislativa"],
  "poplatky-za-znecistovani-ovzdusi-jak-souvisi-mereni-vypocet-emisi-a-provozni-evidence": ["Provozní praxe pro ekology", "Legislativa", "Emise"],
  "provozni-parametr-u-zdroje-emisi-kdy-ho-musi-provozovatel-sledovat-a-zaznamenavat": ["Provozní praxe pro ekology", "Emise"],
  "provozni-rad-zdroje-znecistovani-ovzdusi": ["Provozní praxe pro ekology", "Emise", "Legislativa"],
  "irz-a-spe-dve-hlaseni-v-ispop": ["Provozní praxe pro ekology", "Legislativa"],
  "ispop-prevzeti-provozovny-ovzdusi": ["Provozní praxe pro ekology", "Legislativa"],
  "ispop-spe-vraceno-k-doplneni": ["Provozní praxe pro ekology", "Legislativa"],
  "kontrola-spe-a-poplatkoveho-priznani": ["Provozní praxe pro ekology", "Legislativa"],
  "predani-rocni-evidence-zmena-ekologa": ["Provozní praxe pro ekology", "Legislativa"],
  "portal-prumyslovych-emisi-udaje-2027": ["Provozní praxe pro ekology", "Legislativa"],
  "projektant-vs-ekologicky-konzultant-kdy-zapojit-odbornika-na-ovzdusi-hluk-a-eia": ["Provozní praxe pro ekology", "EIA a povolování", "Hluk a vibrace"],
  "emise-vs-imise-proc-provozovatel-resi-oboji": ["Rozptylové studie", "Emise"],
  "odborne-prilohy-eia-hluk-rozptyl-doprava": ["EIA a povolování", "Rozptylové studie", "Hluk a vibrace"],
  "cena-odborneho-posudku-ovzdusi-rozptylove-studie-provozniho-radu": ["EIA a povolování", "Rozptylové studie"],
  "odborny-posudek-podle-zakona-o-ochrane-ovzdusi-kdy-je-potreba-a-co-musi-obsahovat": ["EIA a povolování", "Rozptylové studie"],
  "kdy-je-potreba-mereni-emisi-a-kdy-staci-jiny-podklad": ["Emise", "Rozptylové studie"],
  "prasnost-prace-na-vice-stanovistich": ["Prašnost a deponie", "Pracovní prostředí"],
  "prach-presyp-mezi-zarizenimi": ["Prašnost a deponie", "Pracovní prostředí", "Emise"],
  "doprava-v-arealu-v-rozptylove-studii": ["Rozptylové studie", "Emise"],
  "rozptylova-studie-areal-v-udoli": ["Rozptylové studie"],
  "prerusovany-provoz-vstupy-rozptylove-studie": ["Rozptylové studie"],
  "jak-cist-imisni-pozadi-mapa-chmu": ["Rozptylové studie", "Emise"],
  "soupis-zdroju-pro-rozptylovou-studii": ["Rozptylové studie", "Provozní praxe pro ekology"],
  "vyduch-a-sani-vzt-na-jedne-strese": ["Rozptylové studie", "Emise"],
  "hluk-na-pracovisti-a-hluk-do-okoli-rozdil-mereni": ["Hluk a vibrace", "Pracovní prostředí"],
  "mereni-mikroklimatu-na-pracovisti-teplota-vlhkost-a-proudeni-vzduchu": ["Pracovní prostředí"],
  "cena-hlukove-studie-podklady-nabidka": ["Hluk a vibrace"],
  "hluk-nocni-provoz-arealu": ["Hluk a vibrace"],
  "hluk-z-provozovny-co-delat-kdyz-si-sousede-stezuji": ["Hluk a vibrace", "KHS, ČIŽP a úřady"],
  "hluk-z-tepelnych-cerpadel-a-vzt-jednotek-co-resit-pred-kolaudaci": ["Hluk a vibrace"],
  "jak-cist-hlukovou-studii-laeq-lafmax-chraneny-prostor-a-nejistota": ["Hluk a vibrace"],
  "kdy-je-potreba-hlukova-studie-a-kdy-mereni-hluku": ["Hluk a vibrace"],
  "proc-nestaci-katalogovy-udaj-zarizeni-pro-hlukove-posouzeni": ["Hluk a vibrace"],
  "protihlukova-opatreni-pred-merenim-hluku": ["Hluk a vibrace"],
  "zalozni-dieselagregat-emise-hluk-a-povolovaci-podklady": ["Hluk a vibrace", "Emise", "EIA a povolování"],
  "prujezdy-vozidel-pro-hlukovou-studii": ["Hluk a vibrace"],
  "akusticke-podminky-prejimka-technologie": ["Hluk a vibrace"],
  "dve-varianty-umisteni-venkovni-jednotky": ["Hluk a vibrace"],
  "kratke-razy-a-udery-mereni-hluku": ["Hluk a vibrace"],
  "hluk-pri-prechodu-na-dvanactihodinove-smeny": ["Hluk a vibrace"],
  "hluk-dva-sousedni-provozy": ["Hluk a vibrace"],
  "premisteni-kompresoru-overeni-hluku": ["Hluk a vibrace"]
};

const NEW_SLUGS = [
  "hierarchie-uradu-khs-cizp-kraj-mzp",
  "lhuta-1-brezna-2027-zmena-povoleni-ovzdusi",
  "kalendar-povinnosti-podnikoveho-ekologa",
  "co-resit-v-ochrane-ovzdusi-v-roce-2027",
  "priprava-na-kontrolu-khs-checklist",
  "evidence-protiprasnych-opatreni-v-provozu",
  "skrapeni-uklid-komunikaci-prasnost-arealu",
  "rozptylova-studie-vs-odborny-posudek",
  "kdy-urad-zada-rozptylovou-studii-u-zmeny",
  "jak-cist-zaver-rozptylove-studie",
  "jak-cist-protokol-kontroly-cizp",
  "spe-a-poplatky-jedna-evidence-dva-vystupy",
  "role-ekologa-pri-jednorazovem-mereni-emisi"
];

/** Editorial order for the rebuilt future calendar (existing + new). */
function buildPublicationQueue(existingFutureSlugs) {
  const earlyNew = [
    "hierarchie-uradu-khs-cizp-kraj-mzp",
    "lhuta-1-brezna-2027-zmena-povoleni-ovzdusi",
    "kalendar-povinnosti-podnikoveho-ekologa",
    "souhrnna-provozni-evidence-ispop-prvni-podani",
    "co-resit-v-ochrane-ovzdusi-v-roce-2027",
    "priprava-na-kontrolu-khs-checklist",
    "podani-ispop-za-firmu-zmocneni-podklady",
    "evidence-protiprasnych-opatreni-v-provozu",
    "rozptylova-studie-vs-odborny-posudek",
    "spe-a-poplatky-jedna-evidence-dva-vystupy"
  ];
  const midNew = [
    "skrapeni-uklid-komunikaci-prasnost-arealu",
    "kdy-urad-zada-rozptylovou-studii-u-zmeny",
    "jak-cist-protokol-kontroly-cizp",
    "jak-cist-zaver-rozptylove-studie",
    "role-ekologa-pri-jednorazovem-mereni-emisi"
  ];
  const reserved = new Set([...earlyNew, ...midNew]);
  const rest = existingFutureSlugs.filter((slug) => !reserved.has(slug));
  // Insert remaining new articles evenly into the rest of the year.
  const out = [...earlyNew];
  const insertEvery = Math.max(3, Math.floor(rest.length / (midNew.length + 1)));
  let mi = 0;
  for (let i = 0; i < rest.length; i++) {
    out.push(rest[i]);
    if ((i + 1) % insertEvery === 0 && mi < midNew.length) {
      out.push(midNew[mi++]);
    }
  }
  while (mi < midNew.length) out.push(midNew[mi++]);
  return out;
}

function ymd(d) {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function distributeDates(count, startIso, endIso) {
  const start = new Date(`${startIso}T00:00:00.000Z`);
  const end = new Date(`${endIso}T00:00:00.000Z`);
  if (count <= 1) return [ymd(start)];
  const span = (end - start) / 86400000;
  const dates = [];
  for (let i = 0; i < count; i++) {
    const offset = Math.round((i * span) / (count - 1));
    const d = new Date(start.getTime() + offset * 86400000);
    dates.push(ymd(d));
  }
  // Enforce minimum 4-day gap by pushing forward when needed.
  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(`${dates[i - 1]}T00:00:00.000Z`);
    let cur = new Date(`${dates[i]}T00:00:00.000Z`);
    const min = new Date(prev.getTime() + 4 * 86400000);
    if (cur < min) {
      cur = min;
      dates[i] = ymd(cur);
    }
  }
  return dates;
}

function setTopics(data, topicsCs, locale) {
  const primary = topicsCs[0];
  if (locale === "en") {
    data.topic = TOPIC_EN[primary] || primary;
    data.topics = topicsCs.map((t) => TOPIC_EN[t] || t);
  } else if (locale === "de") {
    data.topic = TOPIC_DE[primary] || primary;
    data.topics = topicsCs.map((t) => TOPIC_DE[t] || t);
  } else {
    data.topic = primary;
    data.topics = topicsCs;
  }
}

function sleepMs(ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    /* busy wait: Windows file locks are often brief */
  }
}

function writeMatter(filePath, data, content) {
  const body = content.startsWith("\n") ? content : `\n${content}`;
  const text = matter.stringify(body, data);
  let lastError;
  for (let attempt = 0; attempt < 8; attempt++) {
    try {
      fs.writeFileSync(filePath, text, "utf8");
      return;
    } catch (error) {
      lastError = error;
      sleepMs(100 * (attempt + 1));
    }
  }
  throw lastError;
}

function updateExistingFile(filePath, locale, mutator) {
  if (!fs.existsSync(filePath)) return false;
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = matter(raw);
  mutator(parsed.data);
  writeMatter(filePath, parsed.data, parsed.content.replace(/^\n/, ""));
  return true;
}

function normalizeHlukAlias(data) {
  if (typeof data.topic === "string" && data.topic.trim() === "Hluk") {
    data.topic = "Hluk a vibrace";
  }
}

function main() {
  const newBodiesDir = path.join(root, "scripts", "poradna-new-articles");
  if (!fs.existsSync(newBodiesDir)) {
    throw new Error(`Missing ${newBodiesDir}. Create new article markdown files first.`);
  }

  // 1) Retag + normalize Hluk on CS/EN/DE
  let retagged = 0;
  for (const file of fs.readdirSync(articlesDir)) {
    if (!file.endsWith(".md")) continue;
    const slug = file.slice(0, -3);
    const csPath = path.join(articlesDir, file);
    const updated = updateExistingFile(csPath, "cs", (data) => {
      normalizeHlukAlias(data);
      if (RETAG[slug]) setTopics(data, RETAG[slug], "cs");
      else if (typeof data.topic === "string" && data.topic.trim() === "Hluk") {
        setTopics(data, ["Hluk a vibrace"], "cs");
      }
    });
    if (updated && RETAG[slug]) {
      retagged++;
      updateExistingFile(path.join(enDir, file), "en", (data) => setTopics(data, RETAG[slug], "en"));
      updateExistingFile(path.join(deDir, file), "de", (data) => setTopics(data, RETAG[slug], "de"));
    } else if (updated) {
      updateExistingFile(path.join(enDir, file), "en", (data) => {
        if (typeof data.topic === "string" && /^(Noise|Hluk)$/i.test(data.topic.trim())) {
          data.topic = TOPIC_EN["Hluk a vibrace"];
        }
      });
      updateExistingFile(path.join(deDir, file), "de", (data) => {
        if (typeof data.topic === "string" && /^(Lärm|Hluk)$/i.test(data.topic.trim())) {
          data.topic = TOPIC_DE["Hluk a vibrace"];
        }
      });
    }
  }
  console.log(`Retagged ${retagged} Czech articles (+ matching EN/DE when present).`);

  // 2) Create / refresh new articles from scripts/poradna-new-articles
  for (const slug of NEW_SLUGS) {
    const src = path.join(newBodiesDir, `${slug}.md`);
    if (!fs.existsSync(src)) throw new Error(`Missing new article source: ${src}`);
    const parsed = matter(fs.readFileSync(src, "utf8"));
    if (!parsed.data.slug) parsed.data.slug = slug;
    if (!parsed.data.author) parsed.data.author = "NATURCHEM";
    if (!parsed.data.status) parsed.data.status = "published";
    if (!Array.isArray(parsed.data.topics) || !parsed.data.topics.length) {
      throw new Error(`${slug}: topics[] required in source frontmatter`);
    }
    setTopics(parsed.data, parsed.data.topics, "cs");
    const dest = path.join(articlesDir, `${slug}.md`);
    writeMatter(dest, parsed.data, parsed.content.replace(/^\n/, ""));
    console.log(`Wrote ${slug}`);
  }

  // 3) Rebuild future calendar
  const today = "2026-12-17";
  const future = [];
  for (const file of fs.readdirSync(articlesDir)) {
    if (!file.endsWith(".md")) continue;
    const parsed = matter(fs.readFileSync(path.join(articlesDir, file), "utf8"));
    const publishedAt = String(parsed.data.publishedAt || "").slice(0, 10);
    if (!publishedAt || publishedAt <= today) continue;
    future.push({ slug: parsed.data.slug || file.slice(0, -3), publishedAt, file });
  }
  future.sort((a, b) => a.publishedAt.localeCompare(b.publishedAt) || a.slug.localeCompare(b.slug));
  const existingOrder = future.map((f) => f.slug);
  const queue = buildPublicationQueue(existingOrder);
  // Ensure every queued slug exists
  for (const slug of queue) {
    const p = path.join(articlesDir, `${slug}.md`);
    if (!fs.existsSync(p)) throw new Error(`Queue references missing article ${slug}`);
  }
  const dates = distributeDates(queue.length, "2026-12-19", "2027-12-27");
  if (dates.length !== queue.length) throw new Error("Date/queue length mismatch");

  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(`${dates[i - 1]}T00:00:00Z`);
    const cur = new Date(`${dates[i]}T00:00:00Z`);
    const gap = (cur - prev) / 86400000;
    if (gap < 4) throw new Error(`Gap ${gap} days between ${dates[i - 1]} and ${dates[i]}`);
  }

  const schedule = [];
  for (let i = 0; i < queue.length; i++) {
    const slug = queue[i];
    const filePath = path.join(articlesDir, `${slug}.md`);
    updateExistingFile(filePath, "cs", (data) => {
      data.publishedAt = dates[i];
      // Future Czech pack previously used draft; publish-on-date uses published + future date.
      if (data.status === "draft") data.status = "published";
    });
    // Keep EN/DE dates in sync when translation exists.
    updateExistingFile(path.join(enDir, `${slug}.md`), "en", (data) => {
      data.publishedAt = dates[i];
      if (data.status === "draft") data.status = "published";
    });
    updateExistingFile(path.join(deDir, `${slug}.md`), "de", (data) => {
      data.publishedAt = dates[i];
      if (data.status === "draft") data.status = "published";
    });
    const parsed = matter(fs.readFileSync(filePath, "utf8"));
    schedule.push({
      date: dates[i],
      slug,
      title: parsed.data.title,
      topic: parsed.data.topic,
      topics: parsed.data.topics,
      isNew: NEW_SLUGS.includes(slug)
    });
  }

  const outDir = path.join(root, "naturchem-projekt");
  fs.mkdirSync(outDir, { recursive: true });
  const md = [
    "# Náhled: plán poradny 2027 (lokální)",
    "",
    `Vygenerováno skriptem \`scripts/apply_poradna_content_plan.js\`. Rozestup mezi články je nejméně **4 dny**.`,
    "",
    `Počet naplánovaných položek: **${schedule.length}** (z toho nových: **${schedule.filter((s) => s.isNew).length}**).`,
    "",
    "## Kalendář",
    "",
    "| Datum | Nový | Primární téma | Titulek | Slug |",
    "| --- | --- | --- | --- | --- |"
  ];
  for (const row of schedule) {
    md.push(
      `| ${row.date} | ${row.isNew ? "ano" : ""} | ${row.topic} | ${row.title} | \`${row.slug}\` |`
    );
  }
  md.push("", "## Nové články", "");
  for (const row of schedule.filter((s) => s.isNew)) {
    md.push(`- **${row.date}** — [${row.title}](/poradna/${row.slug}/) — témata: ${(row.topics || []).join(", ")}`);
  }
  md.push("");
  fs.writeFileSync(path.join(outDir, "PORADNA-PLAN-2027-NAHLED.md"), md.join("\n"), "utf8");
  fs.writeFileSync(path.join(outDir, "poradna-plan-2027-schedule.json"), JSON.stringify(schedule, null, 2) + "\n", "utf8");
  console.log(`Scheduled ${schedule.length} articles from ${dates[0]} to ${dates[dates.length - 1]}.`);
  console.log("Preview: naturchem-projekt/PORADNA-PLAN-2027-NAHLED.md");
}

if (require.main === module) {
  main();
}

module.exports = { RETAG, NEW_SLUGS, buildPublicationQueue, distributeDates };
