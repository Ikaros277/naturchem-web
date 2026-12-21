/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const load = require("./lib/load-typescript.js")();
const folder = require("path").resolve("src/app/[locale]/nastroje/pruvodce");
const {resolveGuide} = load(folder+"/period.ts");
const {customerScreen} = load(folder+"/customer-menu.ts");

for (const [day,prefix] of [["2026-12-21",""],["2026-12-21","2027/"],["2027-01-01",""],["2027-04-01",""],["2027-12-31",""]]) {
  const resolve = raw => resolveGuide(prefix + raw,day);
  const visited = new Map(), expected = new Set(), reached = new Set();
  const minimum = new Map(), contextual = new Map();
  function walk(path, panel, clicks, original = false) {
    const raw = path.join("/");
    const key = String(original)+raw+"!"+panel;
    if (visited.get(key) <= clicks) return;
    visited.set(key,clicks);
    const s = resolve(raw);
    assert.ok(!s.invalid && !s.preparationOnly,key);
    if(s.result) {
      const leaf = path.at(-1);
      const signature = JSON.stringify(s.result);
      if(original) expected.add(signature);
      else {
        reached.add(signature);
        contextual.set(signature,Math.min(contextual.get(signature)??Infinity,clicks));
        minimum.set(leaf,Math.min(minimum.get(leaf)??Infinity,clicks));
      }
      return;
    }
    const screen = original ? {items:s.question.options} : customerScreen(s,panel);
    const entries = [...screen.items,...(screen.extra?[screen.extra]:[]),...(screen.quick?.links??[])];
    assert.ok(entries.every(Boolean),key);
    if(!original) {
      assert.ok(screen.title && screen.items.length>=2 && screen.items.length<=6,key);
      assert.ok(!(screen.extra && screen.quick) && entries.length<=8,key);
      assert.equal(new Set(entries.map(o=>(o.via?.join("/")??o.next)+"!"+(o.panel??"")+(o.codeEntry?"#kod":""))).size,entries.length,key);
    }
    for (const e of entries) {
      if(e.next==="zdroj" && !e.panel) { assert.ok(s.airAvailable,key);continue; }
      const next = e.parent ? path.slice(0,-1) : e.via ? [...path,...e.via] : e.panel ? path : [...path,e.next];
      if(!original && e.via) {
        const curr = path.slice();
        for(const part of e.via) {
          assert.ok(resolve(curr.join("/")).question.options.some(o=>o.next===part),key+" => "+part);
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
  console.log("Contextual answers over six", [...contextual.values()].filter(x=>x>6).length, "max", Math.max(...contextual.values()));
  assert.ok(Math.max(...minimum.values()) <= 6);
  assert.ok(Math.max(...contextual.values()) <= 6);
  for (const id of ["teploProtokol-stavba","teploProtokol-overit","uzemiAno","natura","podPrahem","eiaMaly"])
    assert.ok(minimum.get(id)<=5, id);
  const notice = "vyzva/vyzvaPrace/kategorie/vibrace/ruce/vysledekPrace/prvni/";
  for (const suffix of ["bezny","zkusebni","overit"])
    assert.ok(visited.get("false"+notice+"prvni-"+suffix+"!")<=6,suffix);
  assert.equal(minimum.get("kategorieNova-bezi"),4);
}
