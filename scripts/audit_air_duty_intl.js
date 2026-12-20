/* eslint-disable @typescript-eslint/no-require-imports */
// Preview gates: default regression sample and the stricter --release variant sweep.
// Any unknown fragment blocks the complete local result, not just its footnote.
const assert = require("node:assert/strict");
const path=require("path"),load=require("./lib/load-typescript.js")(),lib=name=>load(path.resolve(__dirname,"../src/lib/"+name+".ts"));
const {buildAirDuties,nextDutyQuestion,operatingReport2027}=lib("air-operator-rules"),{annexSourceCodes}=lib("air-source-codes");
const date="2026-12-20";

const {dutyQuestionIntl,dutyReportIntl} = lib("i18n/duty-guide/air-duty");
const {checkCode,codeChoices}=lib("i18n/duty-guide/air-code");
const initial = {amount:"1500000",stage:"running",hours500:"over",age:"newer",controlProcess:"no",abatement:"none",parameterInterval:"no",outlet:"yes"};
const missing = new Map();
const release = process.argv.includes("--release");
const sweep = release || process.argv.includes("--audit");
let runs = 0, passed = 0;

function pathFor(code, year, overrides, follow, strict = true) {
  const source={code,label:code,basis:"permit",...(year?{operation2027:true}:{})};
  const answers=year?{stage:"running",permitPresence:"yes"}:{};
  const gaps=new Set();
  for(let n=0;;n++) {
    assert.ok(n<60, "Loop: "+code);
    const q=nextDutyQuestion(source,answers);
    if(!q) break;
    for(const lang of ["en","de"]) {
      const local=dutyQuestionIntl(q,lang,gaps);
      if(local) {
        assert.deepEqual(local.options?.map(o=>o.value),q.options?.map(o=>o.value));
        assert.deepEqual(local.units?.map(u=>u.decimals),q.units?.map(u=>u.decimals));
      }
    }
    const choice=overrides[q.field];
    const valid=q.options ? q.options.some(o=>o.value===choice) : !!choice;
    const value=valid ? choice : q.options?.[0]?.value ?? (q.date?date:"700000");
    if (follow && q.options) for (const o of q.options) if(o.value!==value) follow({...overrides,[q.field]:o.value});
    answers[q.field]=value;
  }
  const cards=year?operatingReport2027(source,answers,"2027-01-01"):buildAirDuties(source,answers,date);
  assert.ok(cards.length);
  for(const lang of ["en","de"]) {
    const report=dutyReportIntl(cards,lang,gaps);
    if(report) {
      assert.deepEqual(report.map(c=>[c.state,c.id,c.sources]),cards.map(c=>[c.state,c.id,c.sources]));
      for(const c of report) assert.ok(c.headline && !JSON.stringify(c).includes("undefined"));
    }
    if(strict) assert.deepEqual([...gaps],[],code+" / "+lang+" "+JSON.stringify([...gaps]).slice(0,320));
  }
  return {answers,cards,gaps};
}

for (const year of [true,false]) for (const code of annexSourceCodes) {
  const seen=new Set();
  function sample(input,expand=false,strict=false) {
    const alternatives=[];
    const {answers,gaps}=pathFor(code,year,input,expand?x=>alternatives.push(x):null,strict);
    const key=JSON.stringify(answers);
    if(seen.has(key)) return;
    seen.add(key);
    runs++;
    if(!gaps.size) passed++;
    for(const phrase of gaps) {
      const row=missing.get(phrase)??{count:0,code,year:year?2027:2026,answers};
      row.count++; missing.set(phrase,row);
    }
    alternatives.forEach(x=>sample(x));
  }
  sample(initial,sweep,true);
  if(sweep) {
    sample({},true);
    for(const amount of ["10000","5000000","15000000","210000000"]) sample({...initial,amount},true);
    if(["1.1","1.2","1.3"].includes(code)) {
      for (const largeFuel of ["yes","no"]) for (const regime27 of ["0","1"]) for(const band27 of ["0","1","2"])
        sample({...initial,amount:"60000000",largeFuel,regime27,band27},true);
    }
    if (["1.1","1.2","1.3","1.4","2.1","9.3","9.7","9.10","9.11","9.14","9.19","7.7","4.13"].includes(code)) {
      for (const amount of ["500000","1000000","1000001","5000000","6000000","15000000","30000000","49999999","50000000","200000001"])
        for(const age of ["older","newer"]) sample({...initial,amount,age},true);
    }
    for(const variant of [{stage:"new"},{permit:"specific"},{permit:"integrated"},{amount:"6000000"},{amount:"50000000"},{amount:"unknown"},{permitPresence:"no"}])
      sample({...initial,...variant});
  }
}
function result(code,override) {return pathFor(code,true,{...initial,...override}).cards;}
// 2027: Annex 2, Part II to Decree 415/2012 and Article II of Decree 398/2025.
for (const [options, oxygen] of [[{airHeating:"0"},17],[{airHeating:"1"},3],[{airHeating:"0",fuel:"solid",group27:"1"},17]]) {
  const limits = result("1.4",options).find(c=>c.id==="limits");
  assert.ok(limits.text.includes("O₂ "+oxygen+" %"));
  for (const lang of ["en","de"]) assert.match(dutyReportIntl([limits],lang)[0].text,new RegExp("O₂ "+oxygen+" ?%"));
}
for(const [code,opts,expected] of [
  ["1.4",{age:"older",airHeating:"1",amount:"5000000"},/2030/],
  ["1.4",{airHeating:"unknown"},/výměníkem/],
  ["1.1",{age:"older",amount:"5000001",districtHeat:"1"},/1 100/],
  ["1.2",{fuel:"fluid",group27:"4",amount:"5000000"},/1\.2\.2/],
  ["1.3",{gridDrive:"1"},/1\.3\.2/],
  ["1.3",{gridDrive:"0",age:"older",amount:"5000001"},/1\.3\.2/],
]) {
  const c=result(code,opts).find(c=>c.id==="limits");
  assert.equal(c.state,"review");assert.match(c.text,expected);
}
assert.match(result("1.4",{airHeating:"1",age:"older",amount:"5000001",districtHeat:"0"})[0].text,/3\.1\.2/);
// § 25: wet gas. Annex 9 uses strict > thresholds, not >=.
for(const [i,[threshold,limit]] of [[1250,100],[2750,1700],[2500,500],[500,150],[500,50],[50,10],[100,20],[200,50],[50,10],[5000,500]].entries()){
  const opts={regime27:"1",group27:String(Math.floor(i/5)),item27:String(i%5)};
  for(const band27 of ["0","1"]){
    const c=result("2.2",{...opts,band27}).find(c=>c.id==="general");
    assert.ok(c.text.includes("nad "+threshold+" g/h"));
    if(band27==="0") assert.ok(c.headline.endsWith(": "+limit+" mg/m³"));
    else assert.match(c.headline,/práh není překročen/);
    for(const lang of ["en","de"]){
      const translated=dutyReportIntl([c],lang)[0];
      assert.ok(translated.text.includes(threshold+" g/h"));
      if(band27==="0") assert.ok(translated.headline.endsWith(": "+limit+" mg/m³"));
      else assert.doesNotMatch(translated.headline,/mg\/m³/);
    }
  }
}
for(const code of ["9.10","9.14"]) {
  for(const lang of ["en","de"]) for(const candidate of codeChoices(code,lang))
    assert.equal(checkCode(candidate,{eligibilityScope:"single",eligibilityVariant:"new","eligibility:solvent":"15000000"},lang).status,"overlap");
  assert.match(result(code,{amount:"15000000",regime27:"3"})[0].headline,/15 t/);
}
assert.match(result("1.2",{item27:"1"})[0].headline,/500,/);
assert.match(result("1.2",{item27:"0"})[0].headline,/253,/);
assert.match(result("1.1",{age:"older"})[0].text,/3\.1\.2/);
assert.match(result("1.1",{age:"newer"})[0].text,/3\.1\.1/);
assert.match(result("1.1",{amount:"5000000"})[1].headline,/3 kalendářní/);
assert.match(result("1.1",{amount:"5000001"})[1].headline,/jednou za kalendářní rok/);
assert.match(result("1.1",{amount:"1000000"})[1].headline,/nelze/);
assert.match(result("7.7",{metalProcess:"wood-sand"})[0].headline,/5 mg/);
assert.doesNotMatch(result("4.14",{metalProcess:"resistance"})[0].headline,/50 mg/);
assert.equal(result("1.1",{operatingScope:"missing"})[0].state,"review");
for(const lang of ["en","de"]) {
  const c=result("4.13",{metalProcess:"dry"});
  const changed=c.map(card=>({...card,text:card.text+" [untranslated qualification]"}));
  assert.equal(dutyReportIntl(changed,lang),undefined);
}
console.log("EN + DE: "+passed+"/"+runs+" complete code/year/answer paths; "+missing.size+" missing phrases");
if(process.argv.includes("--list")) console.log(JSON.stringify([...missing].sort((a,b)=>b[1].count-a[1].count)));
if(release && missing.size) process.exitCode=1;
