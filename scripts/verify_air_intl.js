/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const path = require("node:path");
const loader = require("./lib/load-typescript.js")();
const lib = name => loader(path.resolve(__dirname, "../src/lib/" + name + ".ts"));
const { annexSourceCodes, annexSourceRows } = lib("air-source-codes");
const { checkCode, codeChoices } = lib("i18n/duty-guide/air-code");
const { airScreen } = lib("i18n/duty-guide/air-screen");
const { eligibilityQuestion, evaluateEligibility } = lib("air-annex-eligibility");
const { assessSource, sourceFamilies } = lib("stationary-source-guide");
const day = "2026-12-20";
let checks = 0;
function walk(source, answers, lang) {
  checks++;
  const q = eligibilityQuestion(source, answers);
  const local = checkCode(source, answers, lang);
  if (!q) {
    assert.equal(local.status, evaluateEligibility(source, answers).status);
    assert.ok(local.text);
    return;
  }
  assert.equal(q.field, local.field);
  assert.ok(local.title);
  assert.deepEqual(local.options?.map(o => o.value), q.options?.map(o => o.value));
  assert.deepEqual(local.units?.map(u => u.decimals), q.units?.map(u => u.decimals));
  for (const value of local.options?.map(o => (assert.ok(o.label), o.value)) ?? ["unknown","10000000","15000000","1"]) {
    walk(source, {...answers,[q.field]:value},lang);
  }
}
for (const lang of ["en","de"]) {
  const seen = new Set();
  for (const code of annexSourceCodes) for (const source of codeChoices(code,lang)) {
    assert.equal(source.code,code);
    assert.ok(source.label && !source.label.includes("undefined"));
    seen.add(source.annexRow);
    walk(source,{},lang);
  }
  assert.equal(seen.size,annexSourceRows.length);
  assert.deepEqual(codeChoices("__proto__",lang),[]);
  for (const [code,field] of [["6.20","annualMass"],["7.11","dailyMass"]]) {
    for (const source of codeChoices(code,lang)) {
      assert.equal(checkCode(source,{eligibilityScope:"single",["eligibility:"+field]:"10000000"},lang).status,"overlap");
    }
  }
  const boiler = {source:"single", commissioning:"newer", operation:"regular"};
  for (const [value,conditional] of [["300",undefined], ["300.001",true],["999.999",true],["1000",false],["5000",false],["5000.001",undefined]]) {
    for (const permit of ["no","unknown","yes"]) {
      const a = {...boiler, power:{value,unit:"kW",unknown:false},permit};
      const r = airScreen(lang,"boiler",a,day);
      assert.equal(r.limits?.conditional,permit === "yes" ? conditional : undefined);
      assert.equal(airScreen(lang,"boiler",a,"2027-01-01").limits,undefined);
    }
  }
  for(const [family, group] of Object.entries(sourceFamilies)) {
    const screen = a => airScreen(lang,"source",a,day);
    const menu = screen({family}).choices;
    assert.deepEqual(menu.map(o=>o.answer.technology),group.options.map(o=>o.id));
    for (const option of menu) {
      assert.ok(option.label);
      const a = {family,...option.answer,scope:"single"};
      const s = screen(a);
      assert.ok(s.title);
      if (!s.input) continue;
      for(const unit of s.input.units) {
        const args = {...a, quantity:{unit,value:"10000",unknown:false}};
        const r = screen(args), cs = assessSource(args,day);
        assert.equal(r.code,cs.kind === "listed"?cs.rule.code:undefined);
        if(r.input) assert.ok(r.title && r.input.key === "quantityAlt");
      }
    }
  }
}
console.log("EN/DE: " + checks + " classification checks, " + annexSourceRows.length + " rows, technology menus and boiler boundaries passed");
