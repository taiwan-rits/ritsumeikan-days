// Engine integration checks. Run with: node check.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const elements=new Map(),storage=new Map();
function element(id){if(!elements.has(id))elements.set(id,{innerHTML:'',textContent:'',value:'',style:{},dataset:{},classList:{add(){},remove(){}},focus(){},querySelector(){return element('dialog');},querySelectorAll(){return[];}});return elements.get(id);}
const context=vm.createContext({console,Math,JSON,Date,Blob,URL,setTimeout(){},clearTimeout(){},setInterval(){},performance:{now:()=>0},fetch:()=>new Promise(()=>{}),localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},document:{getElementById:element,documentElement:{},hidden:false,addEventListener(){},createElement:()=>({click(){}})},window:{addEventListener(){}}});
for(const file of ['content.js','experiences.js','incidents.js','campus-life.js','youth-life.js','game.js'])vm.runInContext(fs.readFileSync(`${__dirname}/${file}`,'utf8'),context,{filename:file});
const run=code=>vm.runInContext(code,context);
run('render=()=>{}');
let completed=0,decisionTotals=[],autoShares=[];
for(const course of ['CE','SS','GL','SSG'])for(const locale of ['ja','en','zh']){
 run(`lang='${locale}';newStudent('Test Student');s.speed=30;`);
 let iterations=0;
 while(!run('s.graduated')&&iterations++<2000){
  const type=run('s.pending?.type');
  if(!type){run('tick(.5)');continue;}
  run('save()');assert.equal(run('JSON.parse(localStorage.getItem(SAVE_KEY)).pending.type'),type);
  const before=run('s.elapsed');run('tick(50)');assert.equal(run('s.elapsed'),before,'Choices must pause time');
  if(type==='committee')run('s.committee=0;s.committees.push({year:year(),id:0});finishPending()');
  else if(type==='club')run("s.club='hockeyM';finishPending()");
  else if(type==='course')run(`s.nextCourse='${course}';finishPending()`);
  else if(type==='year3Course')run(`chooseYear3Course('${course}')`);
  else if(type==='tripDestination')run("s.tripDestination='cairns';finishPending()");
  else if(type==='event')run(`resolveEvent(s.pending.event,${iterations}%s.pending.event.options.length)`);
  else if(type==='exam')run("s.pending.stage='result';renderExam(s.pending);$('examDone').onclick()");
  else if(type==='faculty')run("s.faculty=s.destination==='rits'?'info':null;finishPending()");
  else throw new Error(type);
 }
 assert.ok(run('s.graduated'),'Must reach graduation');assert.equal(run('s.exams.length'),15);assert.equal(run('s.reports.length'),9);assert.equal(run('s.toefl.length'),6);assert.equal(run('s.committees.length'),3);assert.equal(run('s.course'),course);assert.ok(run('s.aptitude>=80&&s.aptitude<=400'));
 assert.equal(run('s.reports.filter(r=>[3,8,11].includes(r.month%12)).length'),9);
 assert.equal(run('s.annualReports.length'),3);
 assert.ok(run('s.annualReports.every(r=>r.scores.every(x=>x.rating>=1&&x.rating<=5))'));
 assert.ok(run('s.tripCompleted'));
 assert.equal(run("s.logs.find(l=>l.eventId==='trip-join').month"),3,'Recruitment must be in July, year 1');
 assert.ok(run('Object.entries(s.stats).filter(([k])=>k!=="energy").every(([,v])=>v<95)'), 'Abilities should not saturate');
 assert.ok(run('s.logs.some(l=>l.eventId?.startsWith("role-"))'),'Committee episodes should occur');
 assert.ok(run('s.randomChoices<=5'),'Routine choices must be capped');
 assert.ok(run('s.logs.filter(l=>l.mode==="auto").length/s.logs.length>.85'),'At least 85% of the feed must unfold automatically');
 assert.ok(run('s.logs.some(l=>l.kind==="mishap")'),'Mishaps should appear');
 assert.ok(run('s.logs.some(l=>l.kind==="lucky")'),'Good news should appear');
 assert.equal(run('s.logs.filter(l=>l.reportIndex!==undefined).length'),9,'Each term report should arrive automatically');
 decisionTotals.push(run('s.randomChoices'));autoShares.push(run('s.logs.filter(l=>l.mode==="auto").length/s.logs.length'));
 assert.ok(run('s.exams.every(e=>e.scores.every(x=>x.score>=0&&x.score<=100))'));
 assert.ok(run('s.toefl.every(e=>e.score>=330&&e.score<=550)'));
 assert.ok(run('finalScore().total>=0&&finalScore().total<=1150'));
 assert.equal(run('new Set(s.logs.map(l=>l.month)).size'),36);
 run('renderGame();renderGraduation();renderTranscript();renderSchoolGuide();renderPastReport(0);renderPastReport(8);renderAnnualReport(1);renderAnnualReport(3)');
 assert.ok(!element('app').innerHTML.includes('undefined'),'No untranslated undefined text');completed++;
}
// Baseline probabilities use one latent percentile per student.
const rates=run(`(()=>{const oldLog=log,oldSave=save;log=()=>({});save=()=>{};let initial=0,final=0;try{for(let i=0;i<10000;i++){s.reveals=[];s.toefl=[];s.stats.english=50;s.toeflLuck=(i+.5)/10000;for(let j=0;j<6;j++){generateToefl();if(j===0&&s.toefl[0].score>400)initial++;}if(s.toefl.some(e=>e.score>400))final++;}}finally{log=oldLog;save=oldSave;s.reveals=[];}return{initial:initial/10000,final:final/10000};})()`);
assert.equal(rates.initial,.5);assert.equal(rates.final,.95);
run("s.reports=[{average:100}];s.aptitude=400;s.toefl=[{score:550}]");assert.equal(run('finalScore().total'),1150);
run("s.toefl=[{score:429}]");assert.equal(run('finalScore().bonus'),0);
run("s.toefl=[{score:430}]");assert.equal(run('finalScore().bonus'),30);
run("s.graduated=false;s.month=33;s.destination='retry';s.toefl=[{score:399}];s.toeflLuck=0;generateToefl();while(s.reveals.length)advancePresentation(1)");
assert.equal(run('s.pending.type'),'faculty');assert.notEqual(run('s.destination'),'retry');
run("s.pending=null;s.paused=true;overlay=null;view='game';s.elapsed=12;tick(30)");assert.equal(run('s.elapsed'),12);
run('syncClock()');assert.equal(element('nextCountdown').textContent,'—');
// Exact previous-subject comparisons survive JSON serialization.
run("s.reports=[{month:3,term:1,scores:[{id:'math1',score:48}],average:48},{month:8,term:2,scores:[{id:'math1',score:61}],average:61}]");
assert.equal(run("previousSubject(JSON.parse(JSON.stringify(s.reports[1])),'math1')"),48);
assert.ok(run("gradeTable(s.reports[1]).includes('+13')"));
assert.ok(run("gradeTable(s.reports[0]).includes(u('firstReport'))"));
assert.equal(run("previousSubject(s.reports[1],'eng')"),null);
run("s.pending=null;s.month=9;s.remedial=[{report:0,subjects:['math1']}];s.subjectBoost={};remedialEvent()");
assert.equal(run('s.pending'),null,'Extra lessons should not interrupt the feed');
assert.equal(run('s.subjectBoost.math1'),3);
// Choice previews and actual gains match; gains diminish with higher stats.
run('s.stats.academic=40');const low=run('adjustedEffects({academic:5}).academic');
run('s.stats.academic=90');const high=run('adjustedEffects({academic:5}).academic');assert.ok(low>high);
assert.ok(run("EPISODES.every(e=>[e.title,e.text,...e.options.map(o=>o.label)].every(v=>v.length===3&&v.every(Boolean)))"));
assert.equal(run('new Set(EPISODES.map(e=>e.id)).size'),run('EPISODES.length'));
assert.ok(run("INCIDENTS.every(e=>[e.title,e.text].every(v=>v.length===3&&v.every(Boolean)))"));
assert.equal(run('new Set(INCIDENTS.map(e=>e.id)).size'),run('INCIDENTS.length'));
run("s.month=13;s.course='SS';s.club='soccer';s.committee=4;s.eventSeen={};s.recentCategories=[]");
const eligible=run('EPISODES.filter(episodeEligible).length');
for(let i=0;i<eligible;i++)run('selectEpisode();s.pending=null');
assert.equal(run('Object.keys(s.eventSeen).length'),eligible,'No repeated event before the eligible deck runs out');
run("s.toefl=[{score:420}];renderGame()");assert.ok(!element('app').innerHTML.includes('/ 550'));
run("s.pending={type:'exam',kind:'toefl',stage:'result',record:{score:420}};renderExam(s.pending)");assert.ok(!element('modalRoot').innerHTML.includes('550'));
// Legacy individual-exam saves migrate once to completed term reports.
run("s.termSystem=false;s.month=8;s.reports=[];s.pending=null;s.exams=[{month:1,title:UI.midterm,scores:[{id:'math1',score:40}]},{month:3,title:UI.finalExam,scores:[{id:'math1',score:60}]}];s=migrateSave(s)");
assert.equal(run('s.reports.length'),1);assert.equal(run('s.reports[0].scores[0].score'),50);
run('s=migrateSave(s)');assert.equal(run('s.reports.length'),1);
// Fresh automatic decks have no repeats and respect club/course restrictions.
run("s.incidentSeen={};s.month=13;s.course='SS';s.club='soccer';s.committee=4;s.logs=[]");
const incidentEligibleCount=run('INCIDENTS.filter(incidentEligible).length');
for(let i=0;i<incidentEligibleCount;i++)run('incidentEvent()');
assert.equal(run('Object.keys(s.incidentSeen).length'),incidentEligibleCount);
assert.ok(run("!s.logs.some(l=>['rsgf-new-view','jssf-new-method','club-hockey-tired','rivio-local','club-costume-fix'].includes(l.eventId))"));
// Rare decisions have a cooldown; forced automatic scenes cannot open a choice.
run("s.pending=null;s.month=15;s.lastDecisionMonth=15;ask({...campEvent(),forceAuto:true})");assert.equal(run('s.pending'),null);
run("s.pending=null;s.flowVersion=undefined;s.pending={type:'exam',kind:'toefl',record:{score:415}};s=migrateSave(s)");
assert.equal(run('s.pending'),null);assert.equal(run('s.logs.at(-1).score'),415);
for(const [score,rating]of [[0,1],[29.99,1],[30,2],[49.99,2],[50,3],[64.99,3],[65,4],[79.99,4],[80,5],[100,5]])assert.equal(run(`ratingFor(${score})`),rating);
for(const [key,path]of Object.entries(run('Object.fromEntries(Object.entries(FACILITIES).map(([k,v])=>[k,v.path]))')))assert.ok(fs.existsSync(`${__dirname}/${path}`),`Facility photo ${key} must exist`);
run("s.reveals=[];s.pending=null;s.paused=false;overlay=null;s.month=18;generateToefl();const beforeReveal=s.elapsed;tick(.5)");assert.equal(run('s.elapsed'),run('beforeReveal'),'Results pause game time while automatically animating');
run('for(let i=0;i<14;i++)tick(.5)');assert.equal(run('s.reveals.length'),0,'Presentation closes without user confirmation');
run("s.month=23;s.tripCompleted=false;s.tripDestination='okinawa';schoolTrip()");assert.ok(run("s.logs.at(-1).title[0].includes('沖縄')"));
assert.ok(run("EPISODES.find(e=>e.id==='course-SS-0').title[0].startsWith('課題研究')"));
assert.ok(run("INCIDENTS.filter(e=>e.id.startsWith('club-')).length>=200"));
assert.ok(run("CLUBS.some(c=>c[0]==='council'&&c[1]===2)"));
run('s.stats.academic=15');assert.ok(run("INCIDENTS.some(e=>e.id==='teacher-call'&&incidentEligible(e))"));
run("s.month=27;generateAptitude()");assert.equal(run('s.logs.at(-1).scoreMax'),400);
run("lang='ja';s.pending={type:'club'};overlay=null;view='game';renderOverlay()");assert.ok(element('modalRoot').innerHTML.includes('生徒会'));assert.ok(element('modalRoot').innerHTML.includes('部活動に入ろう！'));
run("s.pending=null;s.reveals=[];s.stats.academic=12;s.month=3;s.exams=[];s.reports=[];s.annualReports=[];s.remedial=[];generateExam()");assert.ok(run('s.reports[0].scores.some(x=>x.score<50)'));assert.ok(run('s.remedial.length>0'));
assert.ok(run("s.logs.some(l=>l.title[0]==='成績について担任と面談')"));
for(const destination of ['taiwan','cairns','hongkong','okinawa']){run(`s.tripCompleted=false;s.month=23;s.tripDestination='${destination}';schoolTrip()`);assert.ok(run(`s.logs.at(-1).title[0].includes(TRIP_DESTINATIONS.find(d=>d.id==='${destination}').name[0])`));}
// All 16 course pairs: keep the current course, or transfer only as requested.
const transfers={CE:['CE'],SS:['SS','CE','GL'],GL:['GL','CE'],SSG:['SSG','CE','GL']};
for(const [from,allowed]of Object.entries(transfers))for(const to of Object.keys(transfers)){
 run(`newStudent('Course Test');s.course='${from}';s.month=23;s.slot=3;s.elapsed=60;s.reveals=[];overlay=null;s.pending={type:'year3Course'}`);
 assert.deepEqual(Array.from(run('year3Courses()')),allowed);
 const accepted=run(`chooseYear3Course('${to}')`);assert.equal(accepted,allowed.includes(to),`${from} → ${to}`);
 assert.equal(run('s.course'),from,'Year 2 subjects must remain unchanged');
 if(accepted){run('s=migrateSave(JSON.parse(localStorage.getItem(SAVE_KEY)))');assert.equal(run('s.year3Course.to'),to);run('tick(.1)');assert.equal(run('s.month'),24);assert.equal(run('s.course'),to);assert.deepEqual(Array.from(run('subjects()')),Array.from(run(`CURRICULUM[3]['${['SS','SSG'].includes(to)?'science':'arts'}']`)));}
 else assert.equal(run('s.pending.type'),'year3Course','Invalid choices must not dismiss the decision');
}
for(const course of Object.keys(transfers)){
 run(`newStudent('March Test');s.month=23;s.course='${course}';dispatch(2)`);
 assert.equal(run('s.pending?.type'),course==='CE'?undefined:'year3Course');
}
for(const locale of ['ja','en','zh'])for(const [first,last]of [[40,70],[85,85],[40,35],[60,62]]){
 run(`newStudent('<img src=x onerror=alert(1)>');lang='${locale}';s.reports=[{average:${first}},{average:${last}}];s.club='soccer';s.committees=[{year:3,id:4}];s.year3Course={from:'SS',to:'GL'};s.course='GL';s.prizes=[{month:18,title:L('優勝','First place','冠军')}];s.graduated=true;renderGraduation()`);
 const html=element('app').innerHTML;
 assert.ok(html.includes('teacher-letter'));assert.ok(html.includes('SS'));assert.ok(html.includes('GL'));assert.ok(!html.includes('<img src=x'));assert.ok(!html.includes('undefined'));
 assert.ok(run('teacherComments().every(p=>typeof p==="string"&&p.length>0)'));
}
// Youth events respect relationship, year, season and one-time restrictions.
assert.equal(run("INCIDENTS.filter(e=>e.group==='youth').length"),72);
assert.ok(run("INCIDENTS.filter(e=>e.group==='youth').every(e=>e.once&&(!e.facility||FACILITIES[e.facility])&&[e.title,e.text].every(v=>v.length===3&&v.every(Boolean)))"));
run("newStudent('Youth Test');s.month=16;s.club='soccer';s.committee=4;s.partner=false");
assert.ok(run("incidentEligible(INCIDENTS.find(e=>e.id==='youth-three-crushes'))"));
assert.ok(!run("incidentEligible(INCIDENTS.find(e=>e.id==='youth-couple-lunch'))"));
run('s.partner=true');
assert.ok(!run("incidentEligible(INCIDENTS.find(e=>e.id==='youth-three-crushes'))"));
assert.ok(run("incidentEligible(INCIDENTS.find(e=>e.id==='youth-couple-lunch'))"));
run("s.partner=false;recordIncident(INCIDENTS.find(e=>e.id==='youth-three-crushes'))");
assert.equal(run('s.partner'),false,'Approaches must not automatically start a relationship');assert.equal(run('s.pending'),null);
assert.ok(!run("incidentEligible(INCIDENTS.find(e=>e.id==='youth-three-crushes'))"));
run('s=migrateSave(JSON.parse(localStorage.getItem(SAVE_KEY)))');
assert.ok(!run("incidentEligible(INCIDENTS.find(e=>e.id==='youth-three-crushes'))"),'One-time flags survive reload');
run('s.month=0');assert.ok(!run("incidentEligible(INCIDENTS.find(e=>e.id==='youth-festival-queue'))"));
run('s.month=5');assert.ok(run("incidentEligible(INCIDENTS.find(e=>e.id==='youth-festival-queue'))"));
run("s.month=0;s.eventSeen={};playAutomatically(campEvent())");assert.ok(run("s.logs.some(l=>l.eventId==='youth-makino-improv')"));
run("s.month=23;s.tripCompleted=false;schoolEvent()");assert.equal(run("s.logs.filter(l=>l.eventId?.startsWith('youth-trip-')).length"),1,'Trip stories must have a real slot during the trip');
run('schoolEvent()');assert.equal(run("s.logs.filter(l=>l.eventId?.startsWith('youth-trip-')).length"),1);
run("s.month=35;s.course='GL';lang='ja';s.reports=[{average:40},{average:70}]");assert.ok(run("teacherComments().some(p=>p.includes('伸び'))"));
run('s.reports=[{average:85},{average:85}]');assert.ok(run("teacherComments().some(p=>p.includes('高い水準'))"));
run('s.reports=[{average:40},{average:35}]');assert.ok(run("teacherComments().some(p=>p.includes('相談'))"));
run("s.year3Course=undefined;s.club=null;s.prizes=[];s.committees=[];renderGraduation()");assert.ok(element('app').innerHTML.includes('担任の先生から、あなたへ'),'Old graduation saves also receive a letter');
console.log(`PASS: ${completed} full playthroughs; 9 automatic term reports, 15 exam events, 6 automatic TOEFL results; automatic feed share ${Math.round(Math.min(...autoShares)*100)}–${Math.round(Math.max(...autoShares)*100)}%, ${Math.min(...decisionTotals)}–${Math.max(...decisionTotals)} optional routine choices. ${run('INCIDENTS.length')} automatic incidents + ${run('EPISODES.length')} contextual episodes. Archives, score boundaries, pause/save behavior, migration and unique event decks verified. TOEFL baseline: ${rates.initial*100}% / ${rates.final*100}%. All 16 course pairs, April activation, and personalized teacher letters in 3 languages verified.`);
