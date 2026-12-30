/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const root = path.resolve(__dirname, "..");
const cs = path.join(root, ".next/server/app/cs");
const events = [];
let state = [];
const load = require("./lib/load-typescript")({
  react: { useState: () => [state, update => { state = update(state); }] },
  "@/lib/gtag": { sendGtagEvent: (...args) => events.push(args) }
});
const { PreparationList } = load(path.join(root, "src/components/PreparationList.tsx"));

async function main() {
  let blob, clicked = false;
  global.window = { location: { origin: "https://www.naturchem.cz", pathname: "/provozy-a-technologie/lakovny/", search: "?private=hidden" } };
  global.document = { createElement: () => ({ click() { clicked = true; } }) };
  global.setTimeout = callback => callback();
  URL.createObjectURL = file => { blob = file; return "blob:test"; };
  URL.revokeObjectURL = url => assert.equal(url, "blob:test");
  const render = () => PreparationList({ title: "Lakovny", items: ["Výduchy", "Seznam směsí"] }).props.children;
  const toggle = () => render().find(Array.isArray)[1].props.children[0].props.onChange();
  toggle();
  assert.deepEqual(state, [1]);
  render().find(child => child.type === "button").props.onClick();
  assert.ok(clicked);
  const text = await blob.text();
  assert.ok(text.includes("[ ] Výduchy\r\n[x] Seznam směsí"));
  assert.ok(!text.includes("hidden"));
  assert.deepEqual(events, [["prepare_checklist", { page_path: window.location.pathname }]]);
  toggle();
  assert.deepEqual(state, []);
  let guides = 0, lists = 0, notes = 0;
  for (const file of fs.readdirSync(cs, { recursive: true }).filter(f => f.endsWith(".html"))) {
    const body = fs.readFileSync(path.join(cs, file), "utf8").split("</main>")[0];
    const guide = body.match(/data-field-guide="([^"]+)"/);
    if (guide) {
      assert.equal(guide[1], file.split(path.sep).join("/").slice(0, -5));
      assert.equal(body.split('id="priprava-zakazky"').length, 2);
      guides++;
    }
    if (body.includes("data-operation-brief=")) {
      assert.match(body, /Uložit seznam jako TXT/);
      assert.match(body, /type="checkbox"/);
      lists++;
    }
    if (body.includes('data-service-placement="article_practice"')) notes++;
    for (const block of body.matchAll(/<(section|aside) [^>]*(?:data-field-guide=|data-operation-brief=|data-service-placement="article_practice")[\s\S]*?<\/\1>/g)) {
      for (const [, href] of block[0].matchAll(/href="(\/[^"]+)"/g)) {
        const { pathname: route, hash } = new URL(href, "https://www.naturchem.cz");
        const anchor = hash.slice(1);
        const target = path.join(cs, route.slice(1).replace(/\/$/, "") + ".html");
        assert.ok(fs.existsSync(target), file + " " + href);
        assert.ok(!fs.readFileSync(target, "utf8").split("</head>")[0].includes("noindex"), "Unpublished " + href);
        if (anchor) assert.ok(fs.readFileSync(target, "utf8").includes('id="' + anchor + '"'), file + " " + href);
      }
    }
  }
  assert.equal(guides, 33);
  assert.equal(lists, 10);
  assert.ok(notes >= 28);
  console.log("PASS", guides, "guides,", lists, "lists,", notes, "article notes, links and TXT export");
}
main().catch(e => { console.error(e); process.exitCode = 1; });
