/* eslint-disable @typescript-eslint/no-require-imports */
const assert=require("node:assert/strict");
const load=require("./lib/load-typescript.js")();
const {calendarRows,noticeBy,afterMonths}=load("src/lib/air-calendar.ts");
const {airAdvice}=load("src/lib/air-advice.ts");
const {operatingReport2027,buildAirDuties}=load("src/lib/air-operator-rules.ts");
const {annexSourceCodes}=load("src/lib/air-source-codes.ts");
const {isValidContactService}=load("src/lib/contact-services.ts");
const date="2026-12-22";
const a={stage:"running",permitPresence:"yes",permit:"standard",operatingScope:"single",amount:"1500000",fuel:"gas",use:"ordinary",hours500:"over",age:"newer",deviceGroup:"none",abatement:"none",controlProcess:"no"};
const item={basis:"permit",code:"1.1",label:"Kotel",operation2027:true};
const report=(fields)=>operatingReport2027(item,fields,"2027-01-01");
const input={last:"2024-08-31",planned:"2027-03-30",unchanged:true};
const rows=(fields,values=input)=>calendarRows(report(fields),fields,item.code,2027,date,values);
const row=(fields,id,values)=>rows(fields,values).find(r=>r.id===id);
assert.equal(noticeBy("2027-03-30"),"2027-03-18");
// Five clear working days: 23, 28, 29, 30 and 31 December.
assert.equal(noticeBy("2027-01-04"),"2026-12-22");
assert.equal(noticeBy("2027-07-12"),"2027-06-30");
assert.equal(noticeBy("2028-01-01"),undefined);
assert.equal(noticeBy("2027-02-29"),undefined);
assert.equal(afterMonths("2024-08-31",18),"2026-03-01");
assert.equal(afterMonths("2023-08-31",6),"2024-03-01");
assert.equal(row(a,"cycle").when,"31. 12. 2027");
assert.equal(row(a,"notice").when,"18. 3. 2027");
assert.equal(row(a,"cycle",{...input,unchanged:false}),undefined);
assert.equal(row(a,"cycle",{...input,last:"2027-02-10"}),undefined);
assert.ok(row(a,"notice",{...input,last:"2026-11-01"}).check);
assert.equal(row({...a,amount:"1000000"},"cycle"),undefined);
for (const operatingScope of ["missing","change","multiple","uncertain","single"]) {
  const values={...a,operatingScope};
  const plan=airAdvice(report(values),values,"dates");
  assert.doesNotMatch(plan.title+" "+plan.action,/vyhledejte|porovnejte|najděte|zapište|sepište|zakreslete/iu);
  assert.ok(plan.help && plan.button);
  if (operatingScope==="uncertain") assert.doesNotMatch(plan.title,/Více zařízení/);
}
const calc={...a,amount:"800000"};
assert.ok(row(calc,"calc"));
assert.equal(row(calc,"notice"),undefined);
assert.equal(airAdvice(report(calc),calc,"dates").service,"ISPOP");
for(const [first,when] of [["waste","30. 4. 2027"],["regular","31. 5. 2027"]]) {
  const changed={...a,operatingScope:"change"};
  const sourceCode=first==="waste"?"2.1":"1.1";
  const initial=(id,values)=>calendarRows(report(changed),changed,sourceCode,2027,date,values).find(r=>r.id===id);
  assert.ok(initial("first",{event:"2027-01-31",first:first==="waste"?"regular":"waste"}).check);
  assert.equal(initial("first",{event:"2027-01-31",first}).when,when);
  const start = {event:"2027-01-31",first};
  assert.equal(initial("firstNotice",{...start,planned:"2027-03-30"}).when,"18. 3. 2027");
  for (const planned of ["2027-01-29","2027-06-01"]) {
    assert.equal(initial("firstNotice",{...start,planned}).when,"Prověřit termín");
  }
  assert.ok(initial("first",{event:"2027-01-31"}).check);
}
for (const code of ["8","2.1","2.10","1.1",""]) {
  const change={...a,operatingScope:"change"};
  for(const first of ["regular","waste"]) {
    const dates=calendarRows(report(change),change,code,2027,date,{event:"2027-01-31",first});
    const allowed=!code || (code!=="8" && (code==="2.1"||code==="2.10")===(first==="waste"));
    assert.equal(dates.some(r=>r.id==="first" && !r.check),allowed);
  }
}
for (const code of annexSourceCodes) {
  for (const ctx of [{operatingScope:"missing"},{operatingScope:"multiple"},{permit:"integrated"},{permit:"specific"},{permit:"unknown"},{operatingScope:"uncertain"}]) {
    const answers={...a,...ctx};
    const cards=operatingReport2027({...item,code},answers,"2027-01-01");
    assert.equal(calendarRows(cards,answers,code,2027,date,input).length,0,code);
    assert.ok(isValidContactService(airAdvice(cards,answers,"dates").service));
  }
  const absent={stage:"running",permitPresence:"no"};
  const cards=buildAirDuties({basis:"permit",code,label:code},absent,date);
  assert.equal(calendarRows(cards,absent,code,2026,date,input).length,0);
  assert.equal(airAdvice(cards,absent,"dates").service,"Povolení provozu zdroje");
}
// Independent forward count over two complete Czech calendars including boundary dates.
const off = new Set(["2026-04-03","2026-04-06","2027-03-26","2027-03-29"]);
for (const y of [2026,2027]) for(const md of ["01-01","05-01","05-08","07-05","07-06","09-28","10-28","11-17","12-24","12-25","12-26"]) off.add(y+"-"+md);
const iso = ms=>new Date(ms).toISOString().slice(0,10);
const day=86400000;
for(let d=Date.UTC(2026,0,1); d<Date.UTC(2028,0,1);d+=day) {
  const announced=noticeBy(iso(d));
  if(!announced) {assert.ok(iso(d)<="2026-01-08");continue;}
  const at=Date.parse(announced);
  const business=ms=>![0,6].includes(new Date(ms).getUTCDay()) && !off.has(iso(ms));
  let count=0;
  for(let i=at+day;i<d;i+=day) if(business(i))count++;
  assert.equal(count,5,iso(d));
  assert.ok(business(at+day));
}
const {dutyReportIntl}=load("src/lib/i18n/duty-guide/air-duty.ts");
const {unlistedSourceDuties}=load("src/lib/air-unlisted-source.ts");
for(const lang of ["en","de"]) for(const reviewed of [true,false]) for(const power of [undefined,9000,10000,300000,300001]) for(const direct of ["yes","no","unknown"]) {
  const missing=new Set();
  const translated=dutyReportIntl(unlistedSourceDuties(reviewed,date,"solidWater",power,direct),lang,missing);
  assert.ok(translated,JSON.stringify([...missing]));
}
for(const [lang,deadline] of [["cs","18. 3. 2027"],["en","2027-03-18"],["de","18.03.2027"]]){
  for(const fields of [a,calc,{...a,permit:"integrated"},{...a,operatingScope:"missing"},{...a,operatingScope:"multiple"}]){
    const raw=report(fields);
    const cards=lang==="cs"?raw:dutyReportIntl(raw,lang);
    const list=calendarRows(cards,fields,item.code,2027,date,input,lang);
    assert.deepEqual(list.map(r=>[r.id,r.check]),rows(fields).map(r=>[r.id,r.check]));
    if(fields===a) assert.equal(list.find(r=>r.id==="notice").when,deadline);
    for(const goal of ["all","permit","dates","limits","change"]){
      const advice=airAdvice(cards,fields,goal,lang);
      assert.equal(advice.service,airAdvice(raw,fields,goal).service);
      if(lang!=="cs")assert.doesNotMatch(JSON.stringify([advice.title,advice.action,advice.button,advice.help,list]),/[řěčžů]/i);
    }
  }
}
assert.ok(calendarRows(report(a),a,item.code,2027,"2027-04-01",{}).some(r=>r.id==="spePrior"&&r.check));
assert.ok(!row(a,"notice",{...input,last:"2026-11-01"}).text.includes("ISPOP"));
console.log("PASS air calendar: 160 codes, permits, first and repeated measurements, holidays, leap years, independent calculation regime");
