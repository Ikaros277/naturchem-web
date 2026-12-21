/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const load = require("./lib/load-typescript.js")();
const folder = require("path").resolve("src/app/[locale]/nastroje/pruvodce");
const {resolveGuide} = load(folder+"/period.ts");
const {customerScreen} = load(folder+"/customer-menu.ts");

for (const day of ["2026-12-21","2027-01-01","2027-04-01","2027-12-31"]) {
  const visited = new Map(), expected = new Set(), reached = new Set();
  const minimum = new Map();
  function walk(path, panel, clicks, original = false) {
    const raw = path.join("/");
    const key = String(original)+raw+"!"+panel;
    if (visited.get(key) <= clicks) return;
    visited.set(key,clicks);
    const s = resolveGuide(raw,day);
    assert.ok(!s.invalid && !s.preparationOnly,key);
    if(s.result) {
      const leaf = path.at(-1);
      const signature = JSON.stringify(s.result);
      if(original) expected.add(signature);
      else {
        reached.add(signature);
        minimum.set(leaf,Math.min(minimum.get(leaf)??Infinity,clicks));
      }
      return;
    }
    const screen = original ? {items:s.question.options} : customerScreen(s,panel);
    const entries = [...screen.items,...(screen.extra?[screen.extra]:[])];
    assert.ok(entries.every(Boolean),key);
    if(!original) {
      assert.ok(screen.title && screen.items.length>=2 && screen.items.length<=6,key);
      assert.equal(new Set(entries.map(o=>(o.via?.join("/")??o.next)+"!"+(o.panel??"")+(o.codeEntry?"#kod":""))).size,entries.length,key);
    }
    for (const e of entries) {
      if(e.next==="zdroj" && !e.panel) { assert.ok(s.airAvailable,key);continue; }
      const next = e.parent ? path.slice(0,-1) : e.via ? [...path,...e.via] : e.panel ? path : [...path,e.next];
      if(!original && e.via) {
        const curr = path.slice();
        for(const part of e.via) {
          assert.ok(resolveGuide(curr.join("/"),day).question.options.some(o=>o.next===part),key+" => "+part);
          curr.push(part);
        }
      }
      walk(next,e.panel??"",clicks+1,original);
    }
  }
  walk([],"",0,true);
  walk([],"",0);
  const missing=[...expected].filter(x=>!reached.has(x));
  console.log(day,visited.size,expected.size,reached.size,"Missing",missing.length,missing.slice(0,8).map(x=>JSON.parse(x).title));
  console.log("new job",minimum.get("kategorieNova-bezi"),"longer than six",[...minimum.values()].filter(x=>x>6).length,"max",Math.max(...minimum.values()));
  assert.equal(missing.length,0);
  assert.ok([...reached].every(answer=>expected.has(answer)));
  assert.ok([...minimum.values()].filter(x=>x>6).length <= 6);
  assert.equal(minimum.get("kategorieNova-bezi"),4);
}
