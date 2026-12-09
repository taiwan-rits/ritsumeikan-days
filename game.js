'use strict';
const SAVE_KEY='ritsumeikan-days-v1',ART_KEY='ritsumeikan-days-art-v1';
let lang=localStorage.getItem('rits-days-lang')||'ja',s=null,view='title',overlay=null,images={},manifest={},lastTick=performance.now(),revealTimer=null;
let feedFilter='all',followFeed=true,unreadEvents=0,lastRenderedLogCount=0;
const $=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=v=>Array.isArray(v)?v[lang==='en'?1:lang==='zh'?2:0]:v;
const u=k=>t(UI[k]),clamp=(v,a=0,b=100)=>Math.min(b,Math.max(a,v)),rand=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[rand(0,a.length-1)];
const year=()=>Math.floor(s.month/12)+1,month=()=>[4,5,6,7,8,9,10,11,12,1,2,3][s.month%12];
const gradeLabel=y=>lang==='ja'?`高校${y}年生`:lang==='zh'?`高中${y}年级`:`Year ${y}`;
const dateLabel=(m=s?.month||0)=>{let y=Math.floor(m/12)+1,n=[4,5,6,7,8,9,10,11,12,1,2,3][m%12];return lang==='en'?`Year ${y} · ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][n-1]}`:`${lang==='ja'?'高':'高'}${y} · ${n}月`;};
const clubData=()=>CLUBS.find(c=>c[0]===s.club),clubName=()=>clubData()?t(clubData()[2]):u('none');
const courseName=()=>s.course==='Core'?u('core'):s.course;
function year3Courses(current=s.course){return [current,...({SS:['CE','GL'],SSG:['CE','GL'],GL:['CE']}[current]||[])];}
function chooseYear3Course(id){
 if(s.pending?.type!=='year3Course'||!year3Courses().includes(id))return false;
 s.year3Course={from:s.course,to:id};
 log(L('高3のコースを決めました','Your course for year 3 is decided','已确定高三课程'),id===s.course?L(`高3も${id}を継続します。これまでの学びを、最後の1年につなげていきます。`,`You will continue in ${id}, building on what you have learned.`,`高三继续就读${id}，将此前的学习延续到最后一年。`):L(`高3から${s.course}を離れ、${id}で学びます。新しい教科や活動について、担任の先生と確認しました。`,`You will move from ${s.course} to ${id} in year 3. You reviewed the new subjects and activities with your homeroom teacher.`,`高三将从${s.course}转入${id}，已和班主任确认新的科目与活动。`));
 finishPending();return true;
}
function subjects(){return year()===1?CURRICULUM[1]:CURRICULUM[year()][['SS','SSG'].includes(s.course)?'science':'arts'];}
const family=id=>id.startsWith('math')?'math':['modern','language','logic','classic','literature'].includes(id)?'japanese':['chem','bio','physics','earth','science','humanScience'].includes(id)?'science':['history','inquiry','geo','civics'].includes(id)?'social':id;
function toast(message){$('toast').textContent=message;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),2400);}
function save(){if(!s)return;try{localStorage.setItem(SAVE_KEY,JSON.stringify(s));}catch{toast(u('saveError'));}}
function load(){try{const saved=JSON.parse(localStorage.getItem(SAVE_KEY));if(saved?.version===1&&saved.month>=0&&saved.month<36)return migrateSave(saved);}catch{}return null;}
function migrateSave(saved) {
 saved.reports??=[]; saved.eventSeen??={}; saved.recentCategories??=[];
 saved.remedial??=[];saved.subjectBoost??={};saved.habits??={study:0,assignments:0,participation:0};
 saved.examPreparation??=0;saved.reveals??=[];saved.annualReports??=[];saved.tripDestination??='taiwan';saved.tripCompleted??=saved.month>23;saved.incidentSeen??={};saved.lastDecisionMonth??=-4;saved.randomChoices??=0;
 if(!saved.flowVersion){
  if(saved.pending?.type==='exam'){const old=saved.pending,term=old.kind==='term'||old.kind==='regular';saved.logs.push({month:saved.month,title:term?old.record.title:old.kind==='toefl'?UI.toefl:UI.aptitude,text:term?L('学期の成績表が届きました。成績表から確認できます。','Your term report is ready in the archive.','学期成绩单已送达，可从成绩单中查看。'):L(`結果は${old.record.score}点でした。`,`Your score was ${old.record.score}.`,`本次成绩为${old.record.score}分。`),effects:{},type:'exam',kind:'study',mode:'auto',...(term?{reportIndex:saved.reports.findIndex(r=>r.month===old.record.month)}:{score:old.record.score,scoreLabel:old.kind==='toefl'?'TOEFL':UI.aptitude})});saved.pending=null;}
  if(saved.pending?.type==='event'&&!['trip-join','relationship-start'].includes(saved.pending.event.id)){saved.resumeEvent=saved.pending.event;saved.pending=null;}
  saved.flowVersion=2;
 }
 if(!saved.termSystem){
  const groups=new Map();
  for(const e of saved.exams){const term=termAt(e.month);const key=`${Math.floor(e.month/12)+1}-${term}`;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(e);}
  for(const [key,exams]of groups){const [y,term]=key.split('-').map(Number),end=(y-1)*12+[3,8,11][term-1];if(end>saved.month)continue;
   const ids=[...new Set(exams.flatMap(e=>e.scores.map(x=>x.id)))];
   const scores=ids.map(id=>{const values=exams.flatMap(e=>e.scores.filter(x=>x.id===id).map(x=>x.score));return{id,score:Math.round(values.reduce((a,b)=>a+b,0)/values.length)};});
   saved.reports.push({month:end,year:y,term,title:termTitle(y,term),scores,average:scores.reduce((a,x)=>a+x.score,0)/scores.length,examMonths:exams.map(e=>e.month),migrated:true});
  }
  if(saved.pending?.type==='exam'&&saved.pending.kind==='regular'){
   const old=saved.pending.record;saved.pending={type:'event',event:{id:'legacy-exam-finished',title:old.title,text:L('テストが終わりました。今後の成績は学期ごとにまとめて確認できます。','The exam is finished. Future grades are presented by term.','考试结束，今后的成绩将按学期汇总。'),options:[{label:UI.next,effects:{}}]}};
  }
  saved.termSystem=true;
 }
 for(const y of [1,2,3]){if(!saved.annualReports.some(r=>r.year===y)){const report=makeAnnualReport(saved,y);if(report)saved.annualReports.push(report);}}
 return saved;
}
function adjustedEffects(effects={}) {
 const actual={};
 for(const [k,v] of Object.entries(effects)) {
  if(!(k in s.stats)||!v)continue;
  const old=s.stats[k];
  // Energy changes directly. Ability gains use diminishing returns; deficits
  // still matter, and displayed choice previews use this same calculation.
  const factor=k==='energy'||v<0?1:.36*Math.pow(Math.max(.04,1-old/110),1.25);
  const delta=k==='energy'||v<0?v:Math.max(.1,v*factor);
  actual[k]=Math.round((clamp(old+delta)-old)*10)/10;
 }
 return actual;
}
function apply(effects={}) {
 const actual=adjustedEffects(effects);
 for(const [k,v] of Object.entries(actual))s.stats[k]=Math.round(clamp(s.stats[k]+v)*10)/10;
 return actual;
}
function effectTags(effects={}){return Object.entries(effects).filter(([,v])=>v).map(([k,v])=>`<span class="chip ${v<0?'negative':''}">${u(k)} ${v>0?'+':''}${v}</span>`).join('');}
function log(title,text,effects={},type='life'){
 const actual=apply(effects),entry={month:s.month,title,text,effects:actual,type,kind:type==='exam'?'study':type==='club'?'club':'life',mode:'auto'};
 s.logs.push(entry);save();return entry;
}
function scene(kind='campus',extra=''){let src=images[kind]||manifest[kind]||images.campus||manifest.campus;return `<div class="scene ${extra}">${src?`<img src="${esc(src)}" alt="${u(kind==='sports'?'sport':kind==='graduation'?'graduationArt':kind==='festival'?'festival':'campus')}" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><div hidden style="height:100%">${campusSVG()}</div>`:campusSVG()}<span class="scene-tag">RITSUMEIKAN DAYS / ${s?dateLabel():'SPRING'}</span><span class="scene-stamp">a chapter of your youth</span></div>`;}
function campusSVG(){return `<svg viewBox="0 0 720 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${u('campus')}"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#c7dbdf"/><stop offset="1" stop-color="#f2efe4"/></linearGradient><pattern id="windows" width="43" height="43" patternUnits="userSpaceOnUse"><rect width="43" height="43" fill="#d2d3c8"/><rect x="6" y="7" width="30" height="24" fill="#557983"/><path d="M21 7v24M6 19h30" stroke="#a6b7b8" stroke-width="2"/></pattern></defs><rect width="720" height="600" fill="url(#sky)"/><circle cx="550" cy="116" r="49" fill="#f9f4da"/><path d="M0 317l80-53 90 23 110-42 160 36 110-40 170 57v180H0" fill="#a5b4a1"/><path d="M33 305h405v196H33z" fill="#dddccf"/><path d="M51 327h365v146H51z" fill="url(#windows)"/><path d="M425 243h238v271H425z" fill="#eceade"/><path d="M444 274h194v187H444z" fill="url(#windows)"/><path d="M421 235h247v15H421zM27 297h415v13H27z" fill="#82918c"/><rect x="487" y="220" width="75" height="108" fill="#e5e4d8"/><circle cx="525" cy="267" r="24" fill="#f6f4e9" stroke="#536c70" stroke-width="3"/><path d="M525 250v17l12 8" stroke="#536c70" stroke-width="3" fill="none"/><path d="M0 498h720v102H0" fill="#a5b7a2"/><path d="M260 600l183-109h134l143 109" fill="#dddcd0"/><path d="M445 491h115v-16H445z" fill="#738a88"/><path d="M91 478V280M113 454V322M37 487V345" stroke="#6d7867" stroke-width="8"/><g fill="#d6a9ad"><circle cx="73" cy="260" r="65"/><circle cx="14" cy="297" r="62"/><circle cx="114" cy="308" r="69"/><circle cx="45" cy="361" r="59"/></g><g fill="#e7c2c0"><circle cx="30" cy="254" r="40"/><circle cx="104" cy="254" r="42"/><circle cx="130" cy="332" r="34"/></g><g fill="#54786a"><circle cx="677" cy="391" r="65"/><circle cx="710" cy="328" r="58"/><circle cx="633" cy="449" r="46"/></g><path d="M678 494V342" stroke="#6d7867" stroke-width="8"/><g fill="#3f5960"><circle cx="378" cy="503" r="7"/><path d="M371 514h14l4 34h-23z"/><path d="M372 547l-4 22m13-22l5 22" stroke="#3f5960" stroke-width="5"/><circle cx="408" cy="491" r="6"/><path d="M402 501h13l5 31h-22z"/><path d="M405 531l-4 22m11-22l5 22" stroke="#3f5960" stroke-width="4"/></g><g fill="#eac6c4"><ellipse cx="205" cy="510" rx="7" ry="3" transform="rotate(30 205 510)"/><ellipse cx="178" cy="555" rx="6" ry="3"/><ellipse cx="250" cy="454" rx="6" ry="3"/><ellipse cx="307" cy="562" rx="6" ry="3"/></g></svg>`;}
function shell(){document.documentElement.lang=lang==='zh'?'zh-CN':lang;$('language').value=lang;$('brandSub').textContent=u('brand');$('guideButton').textContent=u('guide');$('footer').innerHTML=`<span>RITSUMEIKAN DAYS</span><span>${u('foot')}</span>`;}
function render(){shell();document.body?.classList.toggle('is-playing',view==='game'&&!s?.graduated);if(view==='title')renderTitle();else if(s?.graduated)renderGraduation();else if(s)renderGame();renderOverlay();}
function renderTitle(){const saved=load();$('app').innerHTML=`<section class="hero"><div><span class="eyebrow">YOUR SCHOOL LIFE, YOUR STORY.</span><h1>${u('hero')}</h1><p>${u('intro')}</p><div class="actions"><button class="button red" id="enter">${saved?u('resume'):u('enter')}</button>${saved?`<button class="text-button" id="newStory">${u('new')}</button>`:''}</div><div class="caption">36 MONTHS / 3 YEARS / ONE & ONLY</div></div>${scene()}</section><section class="intro-strip"><div><strong>36</strong><span>${u('months')}</span></div><div><strong>3</strong><span>${u('years')}</span></div><div><strong>1</strong><span>${u('life')}</span></div></section><section class="landing-bottom"><div><span class="eyebrow">THE DAYS THAT MAKE YOU.</span><h2>${u('prologue')}</h2></div><p>${u('prose')}</p></section>`;$('enter').onclick=()=>{if(saved){s=saved;if(s.resumeEvent){const event=s.resumeEvent;delete s.resumeEvent;playAutomatically(event);}view='game';lastTick=performance.now();render();}else openOverlay('enroll');};if($('newStory'))$('newStory').onclick=()=>openOverlay('reset');}
function startingAcademic(){const n=Math.random();return n<.25?rand(10,34):n<.80?rand(35,62):rand(63,85);}
function newStudent(name){const strong=pick(CURRICULUM[1]),weak=pick(CURRICULUM[1].filter(v=>v!==strong));s={version:1,name:name.trim().slice(0,24)||'Haru',gender:Math.random()<.5?'male':'female',course:Math.random()<.15?'GJ':'Core',nextCourse:null,strong,weak,stats:{academic:startingAcademic(),athletic:rand(30,70),leadership:rand(30,65),energy:85,social:35,english:rand(38,62)+(strong==='eng'?12:weak==='eng'?-12:0)},initial:null,month:0,slot:0,elapsed:0,speed:1,paused:false,pending:null,logs:[],exams:[],toefl:[],aptitude:null,club:null,clubSkill:0,committee:null,committees:[],prizes:[],partner:false,affection:0,trip:false,president:Math.random()<.03,toeflLuck:Math.random(),duty:[rand(0,11),rand(0,11),rand(0,11)],faculty:null,destination:null,graduated:false};s.initial={...s.stats};s.reveals=[];s.annualReports=[];s.tripDestination=pick(TRIP_DESTINATIONS).id;s.tripCompleted=false;s.flowVersion=2;s.incidentSeen={};s.lastDecisionMonth=-4;s.randomChoices=0;s.termSystem=true;s.reports=[];s.eventSeen={};s.recentCategories=[];s.remedial=[];s.subjectBoost={};s.habits={study:0,assignments:0,participation:0};s.examPreparation=0;view='game';log(L('入学、おめでとう。','Welcome to your new school.','欢迎入学。'),L('新しい教室で、自分の名前を伝えた。ここから、3年間が始まる。','You introduce yourself in a new classroom. Three years begin here.','在新的教室里介绍自己，三年的生活由此开始。'));save();render();}
function statMarkup(k){return `<div class="stat"><div><span>${u(k)}</span><em id="stat-${k}">${s.stats[k]}</em></div><div class="bar"><i style="width:${s.stats[k]}%"></i></div></div>`;}
function glyph(name){const paths={
 star:'M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3z',
 bolt:'M13 2L4 14h7l-1 8 10-13h-7l1-7z',
 book:'M4 4h6l2 2 2-2h6v15h-6l-2 2-2-2H4V4zM12 6v15',
 flag:'M5 21V3m0 1h13l-2 4 2 4H5',
 heart:'M20.8 5.6c-2-2-5.1-1.8-7 .2L12 7.7l-1.8-1.9c-1.9-2-5-2.2-7-.2-2 2-1.9 5.1.1 7L12 21l8.7-8.4c2-1.9 2.1-5 .1-7z',
 chart:'M4 20V4m0 16h17M8 16v-5m5 5V7m5 9V3',
 clock:'M12 8v5l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z',
 play:'M8 4l12 8-12 8V4z',pause:'M8 4v16M16 4v16',
 list:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',
 school:'M3 21V8l9-5 9 5v13H3zM9 21v-7h6v7M7 9h1M16 9h1',
 circle:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM12 7v6m0 4v.1'
 };return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]||paths.book}"/></svg>`;
}
function kindLabel(kind){return u({lucky:'lucky',mishap:'mishap',study:'studyEvent',club:'clubEvent',decision:'decision',life:'lifeEvent'}[kind]||'lifeEvent');}
function upcoming(){const y=year(),m=month(),items=[];
 if(m===4)items.push(UI.committee);if(m===5&&y===1)items.push(UI.club);
 if([5,10].includes(m))items.push(UI.midterm);if([7,12].includes(m))items.push(UI.finalExam);if(m===2)items.push(UI.yearExam);
 if([7,12,3].includes(m))items.push(UI.reportLabel);if(y>=2&&[6,9,1].includes(m))items.push(UI.toefl);
 if(m===9)items.push(UI.festival);if(m===10)items.push(UI.sport);if(m===11&&s.course==='GL')items.push(L('RSGF','RSGF','RSGF'));if(m===11&&s.course==='SSG')items.push(L('JSSF','JSSF','JSSF'));
 if(y===3&&m===9)items.push(UI.aptitude);if(y===3&&m===12)items.push(UI.future);if(m===3)items.push(y===3?UI.graduationArt:L('終業式','Year-end ceremony','结业典礼'));
 return items.length?items:[L('授業・探究・部活動','Classes, research & clubs','课程、探究与社团')];
}
function syncClock(){const next=s.slot<3?[1,20,40][s.slot]:61;
 if($('clockLabel'))$('clockLabel').textContent=`${Math.floor(s.elapsed)} / 60s`;
 if($('nextCountdown'))$('nextCountdown').textContent=s.paused||s.pending||overlay?'—':`${Math.max(0,Math.ceil((next-s.elapsed)/s.speed))}${lang==='en'?'s':'秒'}`;
 if($('monthProgress'))$('monthProgress').style.width=`${s.elapsed/60*100}%`;
}
function renderGame(){
 const previousScroll=$('feedList')?.scrollTop||0,newCount=Math.max(0,s.logs.length-lastRenderedLogCount),isNew=newCount>0;
 if($('feedList'))$('feedList').onscroll=null;
 if(!followFeed&&isNew)unreadEvents+=newCount;
 const all=s.logs.map((l,i)=>({l,i})),filtered=all.filter(({l})=>feedFilter==='all'||(l.kind||'life')===feedFilter).slice(-35).reverse();
 const latestReport=s.reports.at(-1),latestChanges=s.logs.slice().reverse().find(l=>Object.values(l.effects||{}).some(Boolean))?.effects||{};
 const kind=month()===9?'festival':month()===10?'sports':'campus';
 $('app').innerHTML=`<div class="play-shell"><section class="season-banner"><div class="season-info"><div class="season-kicker">RITSUMEIKAN DAYS <span>${s.month+1} / 36</span></div><h1>${dateLabel()}</h1><p>${u('feedHelp')}</p><div class="month-track"><div class="bar"><i id="monthProgress" style="width:${s.elapsed/60*100}%"></i></div><span id="clockLabel">${Math.floor(s.elapsed)} / 60s</span></div></div>${scene(kind,'season-art')}</section>
 <button class="mobile-summary" id="quickStatus"><span>${esc(s.name)} <small>${esc(courseName())}</small></span><span>${u('energy')} <b>${s.stats.energy}</b> · ${u('academic')} <b>${s.stats.academic}</b>${glyph('chart')}</span></button>
 <div class="dashboard"><section class="feed-column"><div class="player-controls"><div class="play-state ${s.paused?'stopped':''}"><i></i><span id="playStatus">${u(s.pending?'choosing':s.paused?'paused':'autoplay')}</span></div><div class="transport"><button class="control-button" id="pause" aria-label="${u(s.paused?'play':'pause')}">${glyph(s.paused?'play':'pause')}<span>${u(s.paused?'play':'pause')}</span></button><label class="sr-only" for="speed">Speed</label><select id="speed">${[.5,1,2,5,10,30].map(n=>`<option value="${n}" ${s.speed===n?'selected':''}>${n}×</option>`).join('')}</select></div></div>
 <div class="feed-header"><div><span class="section-kicker">SCHOOL LIFE FEED</span><h2>${u('timeline')}</h2></div><div class="next-count">${glyph('clock')}<span>${u('nextEvent')}<b id="nextCountdown"></b></span></div></div>
 <div class="feed-filters" role="group" aria-label="${u('timeline')}">${['all','lucky','mishap','study','club'].map(k=>`<button data-filter="${k}" aria-pressed="${feedFilter===k}" class="${feedFilter===k?'active':''}">${k==='all'?u('allEvents'):kindLabel(k)}</button>`).join('')}</div>
 <div class="feed-frame"><div id="feedList" class="live-feed" tabindex="0" aria-label="${u('timeline')}">${filtered.length?filtered.map(({l,i},n)=>eventMarkup(l,isNew&&n===0&&i===s.logs.length-1)).join(''):`<div class="feed-empty">${glyph('list')}<p>${u('feedEmpty')}</p></div>`}</div>${!followFeed&&unreadEvents?`<button id="latestPosts" class="new-posts">${u('newEvents')} ${unreadEvents} · ${u('backToLatest')}</button>`:''}</div>
 <div class="feed-footnote"><span>${u('saved')}</span><button class="log-link" id="records">${u('allRecords')}</button></div></section>
 <aside class="status-column"><section class="player-card"><div class="player-avatar">${esc([...s.name][0])}</div><div><span>${gradeLabel(year())} · ${esc(courseName())}</span><h2>${esc(s.name)}</h2><p>${u(s.gender)} · ${clubName()}</p></div></section>
 <section class="status-card"><div class="card-title"><h3>${u('yourStats')}</h3><span>${glyph('chart')}</span></div><div class="status-grid">${['academic','athletic','leadership','energy','social','english'].map(k=>`<div class="status-meter meter-${k}"><div><span>${u(k)}</span><b>${s.stats[k]}<small class="${latestChanges[k]<0?'decreased':''}">${latestChanges[k]?`${latestChanges[k]>0?'+':''}${latestChanges[k]}`:''}</small></b></div><div class="bar"><i style="width:${s.stats[k]}%"></i></div></div>`).join('')}</div></section>
 <section class="quick-links"><button id="grades">${glyph('chart')}<span>${u('transcript')}</span>${latestReport?`<small>${latestReport.year}-${latestReport.term}</small>`:''}</button><button id="schoolGuide">${glyph('school')}<span>${u('courseGuide')}</span></button></section>
 <section class="schedule-card"><div class="card-title"><h3>${u('upNext')}</h3><span>${month()} / 12</span></div><ul>${upcoming().map(item=>`<li>${t(item)}</li>`).join('')}</ul></section>
 <section class="school-mini"><span class="section-kicker">${u('schoolTip')}</span><h3>${t(SCHOOL_GUIDE[Object.keys(SCHOOL_GUIDE)[s.month%6]].title)}</h3><p>${t(SCHOOL_GUIDE[Object.keys(SCHOOL_GUIDE)[s.month%6]].body)}</p></section>
 <div class="sidebar-tools"><button class="log-link" id="art">${u('images')}</button><button class="log-link" id="home">${u('returnTitle')}</button></div></aside></div>
 <nav class="mobile-dock" aria-label="${u('timeline')}"><button id="mobileFeed">${glyph('list')}<span>${u('timeline')}</span></button><button id="mobileStats">${glyph('heart')}<span>${u('yourStats')}</span></button><button id="mobileGrades">${glyph('chart')}<span>${u('transcript')}</span></button><button id="mobileSchool">${glyph('school')}<span>${u('schoolNote')}</span></button></nav></div>`;
 $('pause').onclick=()=>{s.paused=!s.paused;save();render();};$('speed').onchange=e=>{s.speed=Number(e.target.value);save();syncClock();};
 $('grades').onclick=()=>openOverlay('grades');$('records').onclick=()=>openOverlay('records');$('art').onclick=()=>openOverlay('art');$('schoolGuide').onclick=()=>openOverlay('school');$('home').onclick=()=>{save();view='title';render();};
 $('quickStatus').onclick=()=>openOverlay('status');$('mobileStats').onclick=$('quickStatus').onclick;$('mobileGrades').onclick=$('grades').onclick;$('mobileSchool').onclick=$('schoolGuide').onclick;$('mobileFeed').onclick=()=>{feedFilter='all';followFeed=true;unreadEvents=0;render();};
 $('app').querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{feedFilter=b.dataset.filter;followFeed=true;unreadEvents=0;render();});
 const feed=$('feedList');feed.scrollTop=followFeed?0:previousScroll+(isNew?(feed.firstElementChild?.offsetHeight||0)+14:0);
 feed.onscroll=()=>{followFeed=feed.scrollTop<35;if(followFeed){unreadEvents=0;if($('latestPosts'))$('latestPosts').hidden=true;}};
 if($('latestPosts'))$('latestPosts').onclick=()=>{followFeed=true;unreadEvents=0;render();};
 lastRenderedLogCount=s.logs.length;syncClock();
}
function factMarkup(key){const fact=SCHOOL_GUIDE[key];return fact?`<aside class="school-fact"><span>${u('schoolFact')}</span><b>${esc(t(fact.title))}</b><p>${esc(t(fact.body))}</p><a href="${fact.url}" target="_blank" rel="noopener">${t(L('公式の紹介を読む','Read the official guide','阅读官方介绍'))}</a></aside>`:'';}
function eventMarkup(l,latest=false){
 const kind=l.kind||(l.type==='exam'?'study':l.type==='club'?'club':'life'),symbol={lucky:'star',mishap:'bolt',study:'book',club:'flag',decision:'heart',life:'school'}[kind]||'book';
 const score=l.score===undefined?'':`<div class="feed-score"><strong>${l.score}</strong>${l.scoreMax?`<small> / ${l.scoreMax}</small>`:''}<span>${esc(t(l.scoreLabel||UI.average))}</span></div>`;
 const report=l.reportIndex===undefined||l.reportIndex<0?'':`<button class="report-action" data-open-report="${l.reportIndex}">${u('openReport')}${glyph('chart')}</button>`;
 const info=l.info&&SCHOOL_GUIDE[l.info]?`<details class="feed-school-info"><summary>${u('schoolFact')} · ${esc(t(SCHOOL_GUIDE[l.info].title))}</summary>${factMarkup(l.info)}</details>`:'';
 return `<article class="feed-event event-${kind} ${latest?'just-arrived':''}"><div class="event-symbol">${glyph(symbol)}</div><div class="event-main"><div class="event-meta"><span class="event-kind">${kindLabel(kind)}</span><time>${dateLabel(l.month)}</time>${latest?'<span class="event-new">NEW</span>':''}</div><h3>${esc(t(l.title))}</h3><p>${esc(t(l.text))}</p>${score}${l.explanation?`<p class="event-explanation">${esc(t(l.explanation))}</p>`:''}${facilityMarkup(l)}<div class="effects">${effectTags(l.effects)}</div>${report}${l.annualYear?`<button class="report-action" data-open-annual="${l.annualYear}">${u('annualReport')}</button>`:''}${l.info?`<p class="event-context">${esc(t(SCHOOL_GUIDE[l.info]?.body||''))}</p>`:''}${info}</div></article>`;
}
function openOverlay(type,data={}){overlay={type,...data};renderOverlay();}
function closeOverlay(){overlay=null;lastTick=performance.now();render();}
function modal(html,wide=false){$('modalRoot').innerHTML=`<div class="modal-backdrop"><section class="modal ${wide?'wide':''}" role="dialog" aria-modal="true" aria-labelledby="modalTitle" tabindex="-1">${html}</section></div>`;const node=$('modalRoot').querySelector('.modal');node.focus();}
function modalHead(title,tag='YOUR NEXT CHOICE'){return `<span class="eyebrow">${tag}</span><h2 id="modalTitle">${title}</h2>`;}
function closeButton(){return `<div class="actions"><button class="button" id="closeModal">${u('close')}</button></div>`;}
function choices(items,fn,columns=false){return `<div class="choice-list ${columns?'columns':''}">${items.map((x,i)=>`<button class="choice" data-choice="${i}"><b>${esc(t(x.label))}</b>${x.text?`<span>${esc(t(x.text))}</span>`:''}${x.effects?`<span>${effectTags(s?adjustedEffects(x.effects):x.effects)}</span>`:''}</button>`).join('')}</div>`;}
function bindChoices(fn){$('modalRoot').querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>fn(Number(b.dataset.choice)));}
function renderOverlay(){clearTimeout(revealTimer);if(!overlay&&view==='game'&&!s?.pending&&s?.reveals?.length){renderPresentation(s.reveals[0]);return;}if(!overlay&&!(view==='game'&&s?.pending)){$('modalRoot').innerHTML='';return;}let o=overlay||s.pending;
 if(o.type==='tripDestination'){modal(modalHead(u('tripPlace'))+`<p>${u('tripSchedule')}</p>`+choices(TRIP_DESTINATIONS.map(d=>({label:d.name,text:d.text}))));bindChoices(i=>{s.tripDestination=TRIP_DESTINATIONS[i].id;log(UI.tripPlace,TRIP_DESTINATIONS[i].name);finishPending();});
 }else if(o.type==='annual'){renderAnnualReport(o.year);
 }else if(o.type==='status'){
  modal(modalHead(esc(s.name),'PLAYER STATUS')+`<p>${gradeLabel(year())} · ${esc(courseName())} · ${clubName()}</p><div class="status-modal-meters">${['academic','athletic','leadership','energy','social','english'].map(statMarkup).join('')}</div><p style="margin-top:22px">${u('committee')}: ${s.committee===null?u('none'):t(COMMITTEES[s.committee])}<br>${u('relationship')}: ${s.partner?u(s.gender==='male'?'girlfriend':'boyfriend'):u('single')}<br>${u('strong')}: ${t(SUBJECTS[s.strong])}<br>${u('weak')}: ${t(SUBJECTS[s.weak])}</p><div class="actions"><button class="button light" id="statusArt">${u('images')}</button><button class="button light" id="statusArchive">${u('allRecords')}</button><button class="text-button" id="statusHome">${u('returnTitle')}</button></div>`+closeButton());
  $('statusArt').onclick=()=>openOverlay('art');$('statusArchive').onclick=()=>openOverlay('records');$('statusHome').onclick=()=>{overlay=null;view='title';save();render();};
 }else if(o.type==='school'){renderSchoolGuide();
 }else if(o.type==='pastReport'){renderPastReport(o.index);
 }else if(o.type==='enroll'){modal(modalHead(u('enter'),'A NEW CHAPTER')+`<p>${u('enrollIntro')}</p><form id="enrollForm"><label for="studentName">${u('name')}</label><input id="studentName" required maxlength="24" autocomplete="off" placeholder="${u('nameHint')}"><div class="actions"><button class="button red" type="submit">${u('enter')}</button><button class="text-button" type="button" id="closeModal">${u('back')}</button></div></form>`);$('enrollForm').onsubmit=e=>{e.preventDefault();let name=$('studentName').value;if(!name.trim())return;overlay=null;newStudent(name);};$('studentName').focus();
 }else if(o.type==='reset'){modal(modalHead(u('resetTitle'))+`<p>${u('resetText')}</p><div class="actions"><button class="button red" id="resetConfirm">${u('enter')}</button><button class="button light" id="backup">${u('download')}</button><button class="text-button" id="closeModal">${u('back')}</button></div>`);$('resetConfirm').onclick=()=>openOverlay('enroll');$('backup').onclick=()=>download(s||load());
 }else if(o.type==='guide'){modal(modalHead(u('credits'),'FIELD GUIDE')+`<p>${u('guideText')}</p><p>${u('rulesText')}</p><p>${u('scoreFormula')}</p><p>${u('schoolDisclaimer')}</p><div class="records">${SOURCES.map(([name,url])=>`<a href="${url}" target="_blank" rel="noopener">${esc(name)}</a>`).join('')}</div>`+closeButton());
 }else if(o.type==='committee'){modal(modalHead(u('selectCommittee'))+`<p>${u('committeeIntro')}</p>`+choices(COMMITTEES.map((label,i)=>({label,text:COMMITTEE_DETAILS[i]})),null,true));bindChoices(i=>{s.committee=i;s.committees.push({year:year(),id:i});log(L('今年の役割が決まった。','A new role for the year.','新学年的职责确定了。'),COMMITTEES[i],{leadership:3});finishPending();});
 }else if(o.type==='club'){
 const items=o.category===undefined?[{label:UI.sports},{label:UI.culture},{label:UI.studentCouncil,text:L('文化祭・体育祭の運営や、学校生活の改善に関わります。','Help organize festivals and improve school life.','参与文化祭、体育祭运营和校园生活改善。')}]:CLUBS.filter(c=>c[1]===o.category&&(!c[3]||c[3]===s.gender)).map(c=>({label:c[2],id:c[0]}));
 modal(modalHead(u('selectClub'))+`<p>${u('clubIntro')}</p>`+choices(items,null,o.category!==undefined));
 bindChoices(i=>{if(o.category===undefined&&i!==2){s.pending.category=i;save();renderOverlay();}else{const id=o.category===undefined?'council':items[i].id;s.club=id;log(L('部活動に入りました','You joined an activity','已加入社团'),CLUBS.find(c=>c[0]===id)[2],{social:3});finishPending();}});
 }else if(o.type==='course'){modal(modalHead(u('courseTitle'))+`<p>${u('courseIntro')}</p>`+choices(COURSES.map(c=>({label:L(`${c.id} / ${c.n}人`,`${c.id} / ${c.n} students`,`${c.id} / ${c.n}人`),text:c.text}))));bindChoices(i=>{s.nextCourse=COURSES[i].id;log(L('来年への選択。','A choice for next year.','为明年做出的选择。'),L(`${s.nextCourse}で、自分の関心を深めていく。`,`You will explore your interests in ${s.nextCourse}.`,`在${s.nextCourse}课程中深入探索自己的兴趣。`),{leadership:3});finishPending();});
 }else if(o.type==='year3Course'){
 const options=year3Courses();
 modal(modalHead(t(L('高3のコースを決めよう','Choose your course for year 3','选择高三课程')),'YOUR FINAL YEAR')+`<p>${t(L(`現在は${s.course}です。今のコースを継続するか、変更可能なコースを選んでください。変更は高3の4月から反映され、教科やコースの活動も変わります。`,`You are currently in ${s.course}. Continue in your course or choose an available transfer. Changes take effect in April of year 3, including subjects and course activities.`,`目前就读${s.course}。可以继续原课程，或选择允许转入的课程。变更从高三4月生效，科目与课程活动也会随之调整。`))}</p><p class="event-explanation">${t(L('変更できるのは SS・SSG → CE・GL、GL → CE です。それ以外のコース変更はできません。','Transfers are available from SS or SSG to CE or GL, and from GL to CE. No other transfers are available.','允许从SS、SSG转入CE或GL，以及从GL转入CE。其他课程变更不可选。'))}</p>`+choices(options.map(id=>({label:id===s.course?L(`${id}を継続する`,`Continue in ${id}`,`继续${id}`):L(`${id}へ変更する`,`Transfer to ${id}`,`转入${id}`),text:COURSES.find(c=>c.id===id).text}))));
 bindChoices(i=>chooseYear3Course(options[i]));
 }else if(o.type==='event'){const event=o.event;modal(modalHead(esc(t(event.title)))+`<p>${esc(t(event.text))}</p>`+factMarkup(event.info)+choices(event.options));bindChoices(i=>resolveEvent(event,i));
 }else if(o.type==='exam'){renderExam(o);
 }else if(o.type==='faculty'){renderFaculty();
 }else if(o.type==='grades'){renderTranscript(o);
 }else if(o.type==='records'){modal(modalHead(u('memories'),'YOUR SCHOOL ARCHIVE')+`<div class="records">${s.logs.slice().reverse().map(l=>eventMarkup(l)).join('')}</div>`+closeButton(),true);
 }else if(o.type==='art'){modal(modalHead(u('images'),'ART DIRECTION')+`<p>${u('assetIntro')}</p>${['campus','festival','sports','graduation'].map(k=>`<label>${u(k==='sports'?'sport':k==='graduation'?'graduationArt':k)}<input type="file" data-art="${k}" accept="image/png,image/jpeg,image/webp"></label>`).join('')}<div class="actions"><button class="text-button" id="clearArt">${u('clearImages')}</button></div>`+closeButton());$('clearArt').onclick=()=>{images={};localStorage.removeItem(ART_KEY);render();};$('modalRoot').querySelectorAll('[data-art]').forEach(input=>input.onchange=()=>importImage(input));
 }if($('closeModal'))$('closeModal').onclick=closeOverlay;
}
function finishPending(){if(s.pending&&s.pending.type!=='exam')s.lastDecisionMonth=s.month;s.pending=null;save();lastTick=performance.now();render();}
function applyEvent(event,index,automatic=false){
 const option=event.options[index];if(!option)return;
 if(option.action==='partner'){s.partner=true;s.affection=70;}
 if(option.action==='breakup'){s.partner=false;s.affection=0;}
 if(option.action==='trip')s.trip=true;
 if(option.action==='train')s.clubSkill=clamp(s.clubSkill+1.8*(1-s.clubSkill/115));
 if(option.action==='english')apply({english:3});
 if(option.action==='contest')contest();
 if(option.action==='remedial')for(const id of event.subjects||[])s.subjectBoost[id]=Math.min(9,(s.subjectBoost[id]||0)+3);
 if(option.action==='examPrep')s.examPreparation=Math.min(8,s.examPreparation+2);
 if((option.effects?.academic||0)>0)s.habits.study=Math.min(12,s.habits.study+1);
 if(event.category==='research')s.habits.assignments=Math.min(12,s.habits.assignments+1);
 if(event.category==='committee')s.habits.participation=Math.min(12,s.habits.participation+1);
 const text=option.result||event.text.map((v,i)=>`${v} ${option.label[i]}`);
 const entry=log(event.title,text,option.effects||{},event.category==='club'?'club':'life');
 entry.mode=automatic?'auto':'decision';entry.kind=automatic?(event.category==='club'?'club':['study','research'].includes(event.category)?'study':'life'):'decision';
 if(event.info)entry.info=event.info;if(event.facility)entry.facility=event.facility;if(event.id)entry.eventId=event.id;if(event.facility)entry.facility=event.facility;
 if(event.id==='makino-play')contextualYouthEvent('makino');
 save();return entry;
}
function resolveEvent(event,index){applyEvent(event,index,false);finishPending();if(event.id==='trip-join'){s.pending={type:'tripDestination'};save();render();}}
function playAutomatically(event){
 // Automatic everyday actions never start/end relationships or choose a trip.
 const safe=event.options.map((o,i)=>({o,i})).filter(({o})=>!['partner','breakup','trip'].includes(o.action));
 if(!safe.length)return;const index=pick(safe).i;applyEvent(event,index,true);
}
function ask(event){
 const major=event.important||['trip-join','relationship-start'].includes(event.id);
 const rare=!event.forceAuto&&s.month-(s.lastDecisionMonth??-4)>=3&&(s.randomChoices||0)<5&&Math.random()<.12;
 if(major||rare){if(!major)s.randomChoices=(s.randomChoices||0)+1;s.lastDecisionMonth=s.month;s.pending={type:'event',event};save();render();}
 else playAutomatically(event);
}
function ev(title,text,options){return{title,text,options};}
const opt=(label,effects={},result=null,action=null)=>({label,effects,result,action});
function examTitle(m){return [5,10].includes(m)?UI.midterm:m===2?UI.yearExam:UI.finalExam;}
function termAt(index){const m=[4,5,6,7,8,9,10,11,12,1,2,3][index%12];return m>=4&&m<=7?1:m>=8?2:3;}
function termTitle(y,term){return L(`高校${y}年 ${term}学期 成績表`,`Year ${y} · Term ${term} report`,`高${y} 第${term}学期成绩单`);}
function previousSubject(report,id){const index=s.reports.findIndex(r=>r.month===report.month&&r.term===report.term),before=s.reports.slice(0,index<0?s.reports.length:index).at(-1);return before?.scores.find(x=>x.id===id)?.score??null;}
function deltaMarkup(score,previous,report){if(previous===null)return `<span class="grade-delta neutral">${report?.month===s.reports[0]?.month?u('firstReport'):u('newSubject')}</span>`;const d=score-previous;return `<span class="grade-delta ${d>0?'up':d<0?'down':'neutral'}">${d>0?'+':''}${d} <small>${u('change')}</small></span>`;}
function createExamRecord(){
 const focus=rand(-8,8),prepared=s.examPreparation||0;
 const scores=subjects().map(id=>{const affinity=family(id)===family(s.strong)?11:family(id)===family(s.weak)?-13:0;
  return{id,score:clamp(Math.round(19+s.stats.academic*.69+s.stats.energy*.065+(id==='eng'?(s.stats.english-50)*.22:0)+affinity+focus+prepared+(s.subjectBoost[id]||0)+rand(-16,16)),10,100)};
 });
 const e={month:s.month,title:examTitle(month()),scores,average:scores.reduce((a,x)=>a+x.score,0)/scores.length};s.exams.push(e);s.examPreparation=0;return e;
}
function generateExam(){
 const e=createExamRecord();
 log(e.title,L('予定されていた試験を受けました。結果は提出物や授業への取り組みと合わせ、学期末の成績表で確認できます。','You completed the scheduled exam. Results contribute to the term report alongside assignments and class participation.','已参加本次考试，结果将与作业和课堂参与一起汇总到学期成绩单。'),{energy:-4},'exam');
 if([7,12].includes(month()))generateTermReport();
}
function generateTermReport(){
 const y=year(),term=termAt(s.month);if(s.reports.some(r=>r.year===y&&r.term===term))return;
 const exams=s.exams.filter(e=>Math.floor(e.month/12)+1===y&&termAt(e.month)===term);
 const scores=subjects().map(id=>{const values=exams.flatMap(e=>e.scores.filter(x=>x.id===id).map(x=>x.score));const mean=values.length?values.reduce((a,b)=>a+b,0)/values.length:45;
  const coursework=clamp(30+s.stats.academic*.55+s.habits.assignments*.7+s.habits.study*.45+s.habits.participation*.3+rand(-7,7));
  return{id,score:clamp(Math.round(mean*.85+coursework*.15),0,100)};
 });
 const record={month:s.month,year:y,term,title:termTitle(y,term),scores,average:scores.reduce((a,x)=>a+x.score,0)/scores.length,examMonths:exams.map(e=>e.month)};
 s.reports.push(record);
 const failed=scores.filter(x=>x.score<50).map(x=>x.id);
 if(failed.length)s.remedial.push({report:s.reports.length-1,subjects:failed});
 if(failed.length>=3){const notice=log(L('成績について担任と面談','A grade-review meeting with your teacher','与班主任进行成绩面谈'),L('赤点の教科が複数あり、担任から放課後に呼ばれました。部活と勉強の予定を見直し、補講で確認する内容を一緒に決めました。','Several subjects were below 50. Your teacher helped review study and club schedules and plan extra lessons.','多科低于50分，放学后被班主任叫去，一起调整社团与学习安排并确定补习内容。'),{academic:1,energy:-2});notice.kind='study';notice.facility='study';}
 s.habits={study:Math.floor(s.habits.study/2),assignments:Math.floor(s.habits.assignments/2),participation:Math.floor(s.habits.participation/2)};
 const entry=log(record.title,L(`学期平均は${record.average.toFixed(1)}点でした。教科別の点数と前回比は、成績表から確認できます。`,`Your term average is ${record.average.toFixed(1)}. Open the report for subject scores and changes.`,`学期平均${record.average.toFixed(1)}分，可打开成绩单查看各科分数及变化。`),{},'exam');entry.reportIndex=s.reports.length-1;entry.score=record.average.toFixed(1);entry.scoreLabel=UI.average;save();if(term===3)generateAnnualReport(y);
}
function gradeTable(record){return `<div class="table-scroll"><table class="grade-table"><thead><tr><th>${u('subject')}</th><th>${u('reportLabel')}</th><th>${u('previous')}</th><th>${u('change')}</th></tr></thead><tbody>${record.scores.map(x=>{const p=previousSubject(record,x.id);return `<tr><th>${t(SUBJECTS[x.id])}</th><td class="grade-value ${x.score<50?'fail':''}">${x.score}</td><td>${p??'—'}</td><td>${deltaMarkup(x.score,p,record)}</td></tr>`;}).join('')}</tbody><tfoot><tr><th>${u('average')}</th><td>${record.average.toFixed(1)}</td><td colspan="2">/ 100</td></tr></tfoot></table></div>`;}
function renderTranscript(o={}){
 const filter=Number(o.year)||0,records=s.reports.map((r,i)=>({r,i})).filter(({r})=>!filter||r.year===filter),latest=records.at(-1);
 let html=modalHead(u('transcript'),'ACADEMIC RECORD')+`<p>${u('reportHelp')}</p><label for="reportYear">${u('yearFilter')}</label><select id="reportYear"><option value="0">${u('allYears')}</option>${[1,2,3].map(y=>`<option value="${y}" ${filter===y?'selected':''}>${gradeLabel(y)}</option>`).join('')}</select>`;
 if(latest)html+=`<h3 class="report-heading">${t(latest.r.title)}</h3>${gradeTable(latest.r)}`;
 html+=`<h3 class="report-heading">${u('termHistory')}</h3><div class="table-scroll"><table class="grade-table history-matrix"><thead><tr><th>${u('subject')}</th>${records.map(({r})=>`<th>${r.year}-${r.term}<small>${dateLabel(r.month)}</small></th>`).join('')}</tr></thead><tbody>${[...new Set(records.flatMap(({r})=>r.scores.map(x=>x.id)))].map(id=>`<tr><th>${t(SUBJECTS[id])}</th>${records.map(({r})=>{const x=r.scores.find(x=>x.id===id);return `<td class="${x?.score<50?'fail':''}">${x?`${x.score}${deltaMarkup(x.score,previousSubject(r,id),r)}`:'—'}</td>`;}).join('')}</tr>`).join('')}</tbody></table></div><div class="report-list">${records.length?records.map(({r,i})=>`<button class="choice" data-report="${i}"><b>${t(r.title)}</b><span>${u('average')} ${r.average.toFixed(1)} · ${u('openResult')}</span></button>`).join(''):`<p>${u('historyEmpty')}</p>`}</div>`;
 html+=annualArchive(filter);
 html+=`<h3 class="report-heading">${u('examHistory')}</h3><p class="meta">${u('reportMethod')}</p><div class="records">${s.exams.filter(e=>!filter||Math.floor(e.month/12)+1===filter).map(e=>`<div class="record-row">${dateLabel(e.month)} · ${t(e.title)}<p class="meta">${t(L('受験済み。結果は学期成績に反映されます。','Completed. Results contribute to the term report.','已参加，结果将计入学期成绩。'))}</p></div>`).join('')}${s.toefl.filter(e=>!filter||Math.floor(e.month/12)+1===filter).map(e=>`<div class="record-row">${dateLabel(e.month)} · TOEFL <b>${e.score}</b></div>`).join('')}${s.aptitude!==null&&(!filter||filter===3)?`<div class="record-row">${u('aptitude')} <b>${s.aptitude} / 400</b></div>`:''}</div>`+closeButton();
 modal(html,true);$('reportYear').onchange=e=>openOverlay('grades',{year:Number(e.target.value)});$('modalRoot').querySelectorAll('[data-report]').forEach(b=>b.onclick=()=>openOverlay('pastReport',{index:Number(b.dataset.report)}));
}
function renderPastReport(index){const r=s.reports[index];if(!r){closeOverlay();return;}modal(modalHead(t(r.title),'REPORT ARCHIVE')+`<p>${u('reportMethod')}</p>${gradeTable(r)}<div class="actions"><button class="button" id="reportBack">${u('transcript')}</button><button class="text-button" id="closeModal">${u('close')}</button></div>`,true);$('reportBack').onclick=()=>openOverlay('grades');}
function renderSchoolGuide(){modal(modalHead(u('courseGuide'),'SCHOOL GUIDE')+`<p>${u('gameEpisode')}</p><h3>${esc(courseName())}</h3><p>${esc(t(COURSE_DETAILS[s.course]))}</p><div class="course-cards">${COURSES.map(c=>`<section><h3>${c.id}</h3><p>${esc(t(c.text))}</p></section>`).join('')}</div>${Object.keys(SCHOOL_GUIDE).map(factMarkup).join('')}<section class="school-fact"><h3>TOEFL</h3><p>${u('toeflContext')}</p></section><h3 class="report-heading">${t(L('写真で見る校内施設','Campus facilities in photos','照片中的校园设施'))}</h3><div class="facility-gallery">${Object.entries(FACILITIES).map(([id,f])=>`<section>${facilityMarkup({facility:id,title:[],text:[]})}<p>${esc(t(f.description))}</p></section>`).join('')}</div>`+closeButton(),true);}
function generateToefl(){
 const attempt=s.toefl.length,probability=clamp([.50,.64,.75,.84,.90,.95][attempt]+(s.stats.english-50)*.0004,.15,.97);
 const passed=s.toeflLuck<probability||s.toefl.some(x=>x.score>400);
 let score=Math.round(clamp(342+s.stats.english*1.25+attempt*10+rand(-22,33),330,550));score=passed?clamp(score,401,550):clamp(score,330,400);
 const record={month:s.month,score};s.toefl.push(record);
 const entry=log(UI.toefl,score>400?L('今回の結果が届きました。ゲーム内の英語の進学条件を達成しています。過去の結果は成績表から確認できます。','Your result arrived. You meet the game’s language condition. Earlier attempts are in the archive.','本次结果已送达，已满足游戏内英语升学条件，可在成绩单回看历史成绩。'):L('今回の結果が届きました。今回は400点を超えませんでした。英語の授業や交流を続けていきましょう。','Your result arrived. This attempt did not exceed 400. Keep practicing through lessons and exchange.','本次结果已送达，未超过400分，继续通过课程与交流练习吧。'),{english:1},'exam');
 entry.score=score;entry.scoreLabel='TOEFL';entry.explanation=UI.toeflContext;s.reveals.push({type:'toefl',score,elapsed:0,attempt:s.toefl.length});save();
 if(year()===3&&s.destination==='retry'&&score>400){s.destination=null;prepareDestination();s.afterRevealFaculty=true;save();}
 return record;
}
function ratingFor(score){return score>=80?5:score>=65?4:score>=50?3:score>=30?2:1;}
function makeAnnualReport(state,y){
 const terms=state.reports.filter(r=>r.year===y).sort((a,b)=>a.term-b.term);if(terms.length<3)return null;
 const ids=[...new Set(terms.flatMap(r=>r.scores.map(x=>x.id)))];
 const scores=ids.map(id=>{const values=terms.map(r=>r.scores.find(x=>x.id===id)?.score??null),valid=values.filter(v=>v!==null),average=valid.reduce((a,b)=>a+b,0)/valid.length;return{id,terms:values,average,rating:ratingFor(average)};});
 return{year:y,month:(y-1)*12+11,scores,average:scores.reduce((a,x)=>a+x.average,0)/scores.length,ratingAverage:scores.reduce((a,x)=>a+x.rating,0)/scores.length};
}
function generateAnnualReport(y){
 if(s.annualReports.some(r=>r.year===y))return;const report=makeAnnualReport(s,y);if(!report)return;s.annualReports.push(report);
 const entry=log(L(`高校${y}年の学年成績発表`,`Year ${y} annual results`,`高${y}学年成绩公布`),UI.annualHelp,{},'exam');entry.annualYear=y;entry.score=report.ratingAverage.toFixed(1);entry.scoreMax=5;entry.scoreLabel=UI.rating;
 s.reveals.push({type:'annual',year:y,score:report.ratingAverage,elapsed:0});save();
}
function annualTable(report,compact=false){return `<div class="table-scroll"><table class="grade-table annual-table"><thead><tr><th>${u('subject')}</th>${compact?'':report.scores[0].terms.map((_,i)=>`<th>${i+1}${lang==='en'?' term':'学期'}</th>`).join('')}<th>${u('rating')}</th></tr></thead><tbody>${report.scores.map((x,i)=>`<tr style="--row:${i}"><th>${t(SUBJECTS[x.id])}</th>${compact?'':x.terms.map(v=>`<td>${v??'—'}</td>`).join('')}<td><span class="rating-badge rating-${x.rating}">${x.rating}</span><span class="rating-dots" aria-hidden="true">${'●'.repeat(x.rating)}${'○'.repeat(5-x.rating)}</span></td></tr>`).join('')}</tbody></table></div>`;}
function annualArchive(filter){const list=(s.annualReports||[]).filter(r=>!filter||r.year===filter);return `<h3 class="report-heading">${u('annualReport')}</h3><p class="meta">${u('annualHelp')}</p><div class="report-list">${list.map(r=>`<button class="choice" data-open-annual="${r.year}"><b>${gradeLabel(r.year)} · ${u('annualReport')}</b><span>${u('rating')} ${r.ratingAverage.toFixed(1)}</span></button>`).join('')||`<p>${u('historyEmpty')}</p>`}</div>`;}
function renderAnnualReport(y){const report=s.annualReports.find(r=>r.year===y);if(!report){closeOverlay();return;}modal(modalHead(`${gradeLabel(y)} · ${u('annualReport')}`,'ANNUAL RESULTS')+`<p>${u('annualHelp')}</p>${annualTable(report)}<p>${u('annualMean')}: ${report.average.toFixed(1)}</p>`+closeButton(),true);$('closeModal').onclick=closeOverlay;}
function renderPresentation(reveal){
 const annual=reveal.type==='annual',report=annual?s.annualReports.find(r=>r.year===reveal.year):null;
 modal(`<div class="result-presentation">${modalHead(annual?`${gradeLabel(reveal.year)} · ${u('annualReport')}`:u('toefl'),'RESULT ANNOUNCEMENT')}<p class="result-intro">${annual?u('annualHelp'):u('toeflContext')}</p><div class="reveal-number" id="revealNumber">•••</div><p class="reveal-status" id="revealStatus"></p>${report?`<div id="revealGrades" class="reveal-grades" style="opacity:0">${annualTable(report,true)}</div>`:''}<p class="meta" id="revealCountdown">${u('autoReturn')}</p><button class="text-button" id="skipPresentation">${u('skipReveal')}</button></div>`,annual);
 $('skipPresentation').onclick=finishPresentation;updatePresentation();
}
function updatePresentation(){
 const reveal=s.reveals[0];if(!reveal)return;const ready=reveal.elapsed>=2.4,progress=clamp((reveal.elapsed-.6)/1.8,0,1),annual=reveal.type==='annual';
 if($('revealNumber'))$('revealNumber').textContent=reveal.elapsed<.6?'•••':annual?(reveal.score*(1-Math.pow(1-progress,3))).toFixed(1):String(Math.round(330+(reveal.score-330)*(1-Math.pow(1-progress,3))));
 if($('revealStatus'))$('revealStatus').textContent=ready?(annual?`${u('rating')} / 5`:u(reveal.score>400?'conditionMet':'conditionNot')):t(L('結果を確認しています…','Opening the results…','正在查看结果…'));
 if($('revealGrades'))$('revealGrades').style.opacity=ready?'1':'0';
 if($('revealCountdown'))$('revealCountdown').textContent=`${u('autoReturn')} · ${Math.max(0,Math.ceil((annual?8:6)-reveal.elapsed))}s`;
}
function advancePresentation(dt){s.reveals[0].elapsed+=dt;if(s.reveals[0].elapsed>=(s.reveals[0].type==='annual'?8:6))finishPresentation();else updatePresentation();}
function finishPresentation(){s.reveals.shift();if(!s.reveals.length&&s.afterRevealFaculty){s.afterRevealFaculty=false;s.pending={type:'faculty'};}lastTick=performance.now();save();render();}
function facilityFor(entry){
 if(entry.facility&&FACILITIES[entry.facility])return entry.facility;
 const text=[...entry.title,...entry.text].join(' ');
 for(const [pattern,key]of [[/メディアセンター|library/i,'media'],[/カフェテリア|食堂|cafeteria/i,'cafeteria'],[/自習室|補講|study room/i,'study'],[/課題研究室|課題研究|research project/i,'research'],[/理科教室|化学実験/i,'lab'],[/清和会|Seiwakai/i,'hall'],[/プレゼンテーションルーム/i,'presentation'],[/瑞兆軒|Zuichoken/i,'tea'],[/第3グラウンド|ホッケー/i,'hockey'],[/第1グラウンド/i,'ground1'],[/アリーナ/i,'arena1'],[/屋内プール/i,'pool'],[/オープンスペース/i,'open'],[/エントランス/i,'entrance'],[/授業中|教室|classroom/i,'classroom']])if(pattern.test(text))return key;
 return null;
}
function facilityMarkup(entry){const key=facilityFor(entry);if(!key)return '';const f=FACILITIES[key];return `<figure class="facility-shot"><img src="${f.path}" alt="${esc(t(f.name))}" loading="lazy" width="600" height="300"><figcaption><b>${esc(t(f.name))}</b><a href="${f.source}" target="_blank" rel="noopener">${u('facilityCredit')}</a></figcaption><p class="facility-description">${esc(t(f.description))}</p></figure>`;}
function schoolTrip(){
 if(s.tripCompleted)return;const d=TRIP_DESTINATIONS.find(d=>d.id===s.tripDestination)||TRIP_DESTINATIONS[0];s.tripCompleted=true;
 const entry=log(L(`修学旅行で${d.name[0]}へ`,`School trip to ${d.name[1]}`,`修学旅行前往${d.name[2]}`),d.text.map((v,i)=>`${v} ${L('班で予定を確認し、現地での見学や交流を経験しました。実行委員は集合や連絡も担当しました。','Your group followed its plan, explored and exchanged ideas. Committee members helped with schedules and communication.','小组确认行程并参观交流，执行委员也负责集合与联络。')[i]}`),{social:3,leadership:s.trip?3:1,english:d.id==='okinawa'?0:2,energy:-5});entry.explanation=UI.tripSchedule;entry.info='council';save();
}
function generateAptitude(){s.aptitude=Math.round(clamp(130+s.stats.academic*2.25+rand(-35,35),80,400));const entry=log(UI.aptitude,L('夏休み明けの学力テストを受けました。今回の結果は卒業時の総合スコアに反映されます。','You completed the post-summer achievement test. This result contributes to your graduation score.','已参加暑假后的学力测试，本次结果将计入毕业总分。'),{},'exam');entry.score=s.aptitude;entry.scoreLabel=UI.aptitude;entry.scoreMax=400;entry.explanation=L('高3の夏休み明けに受ける400点満点の学力テストです。3年間の基礎学力を確認し、卒業スコアにも反映します。','This 400-point post-summer test checks your academic foundations and contributes to graduation scoring.','高三暑假后的400分满分学力测试，检查基础学力并计入毕业总分。');save();}
function renderExam(o){
 const term=o.kind==='term'||o.kind==='regular',title=term?t(o.record.title):u(o.kind==='toefl'?'toefl':'aptitude');
 if(o.stage==='intro'){
  modal(modalHead(title,'RESULTS')+`<div class="exam-intro"><div class="exam-paper">${o.kind==='toefl'?'Aa':'✎'}</div><p>${term?u('examWait'):t(L('今回の結果を確認しましょう。','Your results are ready.','请查看本次结果。'))}</p><button class="button red" id="reveal">${term?u('reveal'):u('openResult')}</button></div>`);
  $('reveal').onclick=()=>{s.pending.stage='revealing';save();renderOverlay();};return;
 }
 if(o.stage==='revealing'){
  modal(modalHead(title,'RESULTS')+`<div class="exam-intro"><p>${t(L('結果を確認しています。','Opening your results.','正在打开结果。'))}</p><div class="loading-rule"><i></i></div></div>`);
  revealTimer=setTimeout(()=>{if(s?.pending?.type==='exam'){s.pending.stage='result';save();renderOverlay();}},1100);return;
 }
 const html=term?`<p>${u(o.record.scores.some(x=>x.score<50)?'redScore':'passScore')}</p><p class="meta">${u('reportMethod')}</p>${gradeTable(o.record)}`:`<div class="exam-intro"><div class="big-score">${o.record.score}${o.kind==='toefl'?'':'<small> / 400</small>'}</div>${o.kind==='toefl'?`<h3 style="margin-top:25px">${u(o.record.score>400?'conditionMet':'conditionNot')}</h3><p>${u('toeflRule')}</p>`:''}</div>`;
 modal(modalHead(title,'RESULTS')+html+`<div class="actions"><button class="button" id="examDone">${u('next')}</button></div>`,term);
 $('examDone').onclick=()=>{
  log(term?o.record.title:o.kind==='toefl'?UI.toefl:UI.aptitude,term?L(`学期平均は${o.record.average.toFixed(1)}点でした。過去の結果は成績表からいつでも確認できます。`,`Your term average was ${o.record.average.toFixed(1)}. You can review this report in the archive anytime.`,`学期平均${o.record.average.toFixed(1)}分，可随时在成绩单中回看。`):L(`今回の結果は${o.record.score}点でした。`, `Your score was ${o.record.score}.`,`本次成绩为${o.record.score}分。`),o.kind==='toefl'?{english:1}:{},'exam');
  const late=o.kind==='toefl'&&year()===3&&s.destination==='retry'&&o.record.score>400;
  finishPending();if(late){s.destination=null;prepareDestination();s.pending={type:'faculty'};save();render();}
 };
}
function contest(){if(!s.club)return;const sports=clubData()[1]===0;const power=(sports?s.stats.athletic:s.stats.leadership)*.35+s.clubSkill*.65;const win=Math.random()<clamp(.05+power/180,.05,.65);const title=win?L('大会・発表会で最優秀の結果！','Top honors at the competition!','在比赛或展演中获得最高荣誉！'):L('大会・発表会に挑んだ。','You took on a competition.','参加了比赛或展演。');if(win)s.prizes.push({month:s.month,title,club:s.club});log(title,clubData()[2],{social:4,leadership:win?5:2,energy:-10},'club');s.clubSkill=clamp(s.clubSkill+1.5);}
function tick(dt){if(s&&view==='game'&&!s.graduated&&!overlay&&!s.pending&&!document.hidden&&s.reveals?.length){advancePresentation(dt);return;}if(!s||view!=='game'||s.graduated||s.paused||overlay||s.pending||document.hidden)return;s.elapsed=Math.min(60,s.elapsed+dt*s.speed);const due=[1,20,40];if(s.slot<3&&s.elapsed>=due[s.slot]){const slot=s.slot++;dispatch(slot);save();render();return;}if(s.elapsed>=60){if(s.month===35){s.graduated=true;save();render();return;}s.month++;s.slot=0;s.elapsed=0;s.stats.energy=clamp(s.stats.energy+5);if(s.club)s.clubSkill=clamp(s.clubSkill+.4);if(s.month===12)s.course=s.nextCourse||'CE';if(s.month===24&&s.year3Course&&year3Courses(s.year3Course.from).includes(s.year3Course.to))s.course=s.year3Course.to;if(s.partner){s.affection=clamp(s.affection-5);apply({social:1});}save();render();return;}syncClock();}
function dispatch(slot){const m=month(),y=year();
 if(slot===0){schoolEvent();return;}
 if(slot===1){
  if(m===4){s.pending={type:'committee'};return;}
  if([5,7,10,12,2].includes(m)){generateExam();return;}
  if(m===3){generateTermReport();return;}
  if(y>=2&&[6,9,1].includes(m)){generateToefl();return;}
  dailyEvent();return;
 }
 if(y===1&&m===4){ask(campEvent());return;}
 if(y===1&&m===5){s.pending={type:'club'};return;}
 if(y===1&&m===11){s.pending={type:'course'};return;}
 if(y===2&&m===3){if(year3Courses().length>1)s.pending={type:'year3Course'};else log(L('高3もCEで学びます','Continuing in CE for year 3','高三继续就读CE'),L('CEからのコース変更はありません。これまでの学びを振り返り、最後の1年の目標を考えました。','CE continues into year 3. You reflected on your learning and set goals for your final year.','CE课程将延续到高三。回顾此前的学习，思考最后一年的目标。'));return;}
 if(y===3&&m===9){generateAptitude();return;}
 if(y===3&&m===12){prepareDestination();s.pending={type:'faculty'};return;}
 if(y===1&&m===7){ask(tripEvent());return;}
 if(s.remedial.length){remedialEvent();return;}
 if([6,10,1].includes(m)&&s.committee!==null){committeeWork();return;}
 dailyEvent();
}
function schoolEvent(){const m=month(),y=year();if(y===2&&m===3){const fresh=!s.tripCompleted;schoolTrip();if(fresh)contextualYouthEvent('trip');return;}
 if(s.duty[y-1]===s.month%12)log(L('今日は日直','Classroom duty today','今天值日'),L('朝の連絡を確認し、黒板や教室を整えました。','You checked announcements and tidied the classroom.','确认通知并整理黑板和教室。'),{leadership:1});
 if(y===2&&m===6&&s.president)log(L('生徒会長の仕事が始まった','Starting as student council president','开始学生会长的工作'),L('文化祭や体育祭に向けて、執行部で担当と日程を確認しました。','You reviewed roles and schedules for festivals with the council.','和学生会确认文化祭及体育祭的分工与日程。'),{leadership:3});
 if(m===4){
  log(y===1?L('入学式とクラス紹介','Entrance ceremony and introductions','入学典礼与班级介绍'):L('新しい学年のスタート','Starting a new school year','新学年开始'),L('クラスで自己紹介をしました。今学期の予定と、授業や行事の進め方を確認します。','You introduced yourself and reviewed this term’s lessons and events.','在班级自我介绍，确认本学期课程与活动安排。'),{social:2});s.logs.at(-1).info='courses';return;
 }
 if(m===10){ask({id:`sports-${y}`,title:L(`体育祭（${y}年生）`,`Sports day (year ${y})`,`体育祭（高${y}）`),text:L('クラスで出場種目と運営の役割を分担します。練習の時間も限られるので、得意なことを生かせる担当を考えます。','Your class allocates events and organizing duties. With limited practice time, choose a role that suits you.','班级分配参赛项目与运营工作，练习时间有限，选择适合自己的职责。'),info:'council',options:[opt(L('リレーに出場して連携を練習する','Practice coordination for the relay','参加接力并练习配合'),{athletic:3,social:1,energy:-6}),opt(L('用具と集合時間の確認を担当する','Check equipment and assembly times','确认器材与集合时间'),{leadership:2,energy:-3})]});return;}
 if([5,7,2].includes(m)){selectEpisode(m===5?'campus':m===7?'study':'research');return;}
 if(m===6){if(y>=2)selectEpisode('course');else selectEpisode('research');return;}
 if(m===8){const variants=[
  ['夏休みの短期研修を調べる|Exploring summer study programs|了解暑期短期研修','海外研修の案内と部活の予定を見比べている。日程だけでなく、何を学びたいかも考えて選ぼう。|Compare summer program and club schedules, then consider what you want to learn.|比较海外研修与社团日程，也考虑自己想学什么。','英語を使う研修に申し込む|Apply for an English program|报名英语研修','部活の練習と自主学習を組み合わせる|Plan club practice and independent study|结合社团练习与自主学习'],
  ['夏休みの探究活動|Summer research work|暑期探究活动','授業がない日も、調査や実験は進められる。学校を使う日や、班のメンバーが集まれる日を確認する。|Research can continue during vacation. Check access and when your group can meet.|假期也可以推进调查实验，确认学校使用时间与组员能集合的日期。','調査の日程を班で決める|Schedule fieldwork with your group|与小组确定调查日程','海外の資料を調べる|Research sources from overseas|查阅海外资料'],
  ['高3の夏休み|Summer in your final year|高三暑假','学力テストや進路面談が近づいている。これまでの成績を見ながら、今やることを決めよう。|Your achievement test and guidance meeting are approaching. Use past reports to plan your work.|学力测试与升学面谈临近，参考过去成绩决定当前任务。','苦手教科を復習する|Review your weaker subjects|复习薄弱科目','大学の学部を調べる|Explore university faculties|了解大学学部']
 ];const row=variants[y-1];ask({id:`summer-${y}`,title:tx(row[0]),text:tx(row[1]),info:y===1?'global':'inquiry',options:[{label:tx(row[2]),effects:y===1?{english:4,energy:-5}:{academic:3,energy:-4}},{label:tx(row[3]),effects:y===2?{english:2,academic:1}:{leadership:2,energy:3}}]});return;
 }
 if(m===9){const row=[
  ['初めての文化祭|Your first school festival|第一次文化祭','クラス企画の準備が始まった。教室の使い方や担当を相談して、自分たちで一日の流れをつくる。|Your class begins preparing its project, planning space, roles and the day’s schedule.|班级企划开始准备，讨论空间与分工，安排当天流程。','展示の見せ方を考える|Plan how to display the project|考虑展览呈现方式','受付と案内を引き受ける|Handle reception and guidance|负责接待与导览'],
  ['文化祭の企画を改善する|Improving your festival project|改进文化祭企划','去年の反省から、待ち時間や説明のわかりにくさを直したい。限られた準備時間で改善を進める。|Use last year’s feedback to improve queues and explanations with limited preparation time.|根据去年的反馈，在有限准备时间内改善排队与说明。','混雑する場所の動線を見直す|Improve movement around busy areas|改善拥挤区域动线','来場者向けの説明を作り直す|Rewrite visitor instructions|重写来宾说明'],
  ['最後の文化祭|Your final school festival|最后一次文化祭','高3として参加する最後の文化祭。自分の担当だけでなく、初めて運営する後輩から相談も受けた。|At your final festival, younger students ask for help while you manage your own tasks.|高三最后一次文化祭，负责自身任务之余也收到学弟妹的咨询。','後輩と運営の手順を確認する|Review procedures with younger students|与后辈确认运营流程','クラス企画の仕上げに集中する|Focus on finishing your class project|专注完成班级企划']
 ][y-1];ask({id:`festival-${y}`,title:tx(row[0]),text:tx(row[1]),info:'council',options:[{label:tx(row[2]),effects:{leadership:3,energy:-5}},{label:tx(row[3]),effects:{social:2,leadership:1,energy:-3}}]});return;
 }
 if(m===11){
  if(['GL','SSG'].includes(s.course)){
   const gl=s.course==='GL';
   ask({id:`${gl?'rsgf':'jssf'}-${y}`,category:'course',info:'global',title:gl?L('RSGFで海外生と討論','Discussing with overseas students at RSGF','在RSGF与海外学生讨论'):L('JSSFで研究を発表','Presenting research at JSSF','在JSSF发表研究'),
    text:gl?(y===2?L('海外の高校生と、社会課題について英語で話し合います。事前に調べた内容と相手の考えを比べて、班の提案をまとめましょう。','Discuss social issues in English with overseas students. Compare your research with their views and develop a group proposal.','与海外高中生用英语讨论社会问题，比较事前调查与对方观点并汇总小组提案。'):L('去年の経験を生かし、今年は話し合いの進行にも関わります。意見が分かれたとき、背景の違いも確認しながら提案をまとめます。','Building on last year, help guide the discussion. Explore differing backgrounds when developing a shared proposal.','利用去年经验参与主持讨论，在意见分歧时了解背景差异并汇总提案。')):(y===2?L('研究の内容を英語のポスターで紹介します。海外生にも伝わるよう、方法と結果を図で説明する準備をしました。','Introduce your research with an English poster. Use figures to explain the methods and results to international students.','通过英文海报介绍研究，利用图示向海外学生解释方法与结果。'):L('これまで進めた研究を英語で発表します。結果の説明だけでなく、研究の限界や次に調べたいことについても質問を受けます。','Present your research in English, including its limits and future questions as well as the findings.','用英语发表长期研究，除了结果也需要回答研究局限与后续问题。')),
    options:gl?[opt(L('各国の事例を出し合って比較する','Compare examples from different countries','比较各国案例'),{english:3,academic:1,energy:-4}),opt(L('班の意見をまとめて英語で説明する','Summarize and explain the group’s proposal','汇总小组意见并用英语说明'),{english:2,leadership:2,energy:-3})]:[opt(L('研究方法を図で説明する','Explain the method using figures','用图解释研究方法'),{academic:2,english:2,energy:-4}),opt(L('質問を聞き取り、わかる範囲を答える','Listen to questions and answer within your evidence','听取问题并依据证据回答'),{english:3,leadership:1,energy:-3})]});return;
  }
  if(y===1){log(L('コース説明を聞いた','Course information session','听取课程说明'),L('CE・SS・GL・SSGの学びや、2年生以降の活動について説明を聞きました。次の選択でコースを決めます。','You learned about CE, SS, GL and SSG. You will choose a course in the next decision.','了解CE、SS、GL、SSG及高二起的活动，下一次选择时确定课程。'));s.logs.at(-1).info='courses';}else selectEpisode('course');return;
 }
 if(m===12){const labels=[L('球技大会のチーム決め','Choosing teams for the ball games','球类大会组队'),L('球技大会の作戦会議','Ball-game tactics meeting','球类大会战术会议'),L('最後の球技大会','Your final ball-game event','最后的球类大会')];ask({id:`ball-${y}`,title:labels[y-1],text:L('クラス対抗の球技大会に向けて準備する。得意な人だけに任せず、全員が参加できる役割を考えよう。','Prepare for class ball games by finding roles for everyone, not only the strongest players.','准备班级球类对抗赛，不只依靠擅长运动的人，也为每个人找到角色。'),info:'council',options:[{label:L('練習でチームの連携を確かめる','Practice team coordination','练习团队配合'),effects:{athletic:3,energy:-5}},{label:L('出場順と応援の分担を考える','Plan the lineup and cheering roles','规划出场顺序与应援分工'),effects:{leadership:2,social:1}}]});return;}
 if(m===1){selectEpisode(y>=2?'course':'global');return;}
 if(m===3){
  log(y===3?L('卒業式','Graduation ceremony','毕业典礼'):L('終業式','Year-end ceremony','结业典礼'),y===3?L('卒業証書を受け取りました。このあと最後の成績表を確認し、3年間の記録を振り返ります。','You received your diploma. Review your final report and three-year record next.','领取毕业证书，接下来查看最后的成绩单并回顾三年记录。'):L('今年度の授業が終わりました。学年末の成績表を受け取り、来年度に向けて準備します。','The school year has ended. Review your final term report and prepare for next year.','本学年课程结束，领取学年末成绩单并准备下一学年。'),{social:1});return;
 }
 selectEpisode();
}
function committeeWork(){selectEpisode('committee');}
function episodeEligible(e){return (e.role===undefined||e.role===s.committee)&&(!e.course||e.course===s.course)&&(!e.club||e.club===s.club)&&(!e.minYear||year()>=e.minYear)&&(!e.months||e.months.includes(month()))&&(!e.afterTrip||s.tripCompleted)&&(!e.earliestMonth||s.month>=e.earliestMonth);}
function selectEpisode(category=null){
 const eligible=EPISODES.filter(episodeEligible);let pool=eligible.filter(e=>(!category||e.category===category)&&!s.eventSeen[e.id]);
 if(category==='committee'){const roleJobs=pool.filter(e=>e.role===s.committee);if(roleJobs.length)pool=roleJobs;}
 if(!pool.length&&category==='course')pool=eligible.filter(e=>['research','global'].includes(e.category)&&!s.eventSeen[e.id]);
 if(!pool.length)pool=eligible.filter(e=>!s.eventSeen[e.id]);if(!pool.length)pool=eligible;
 if(!category){const fresh=pool.filter(e=>!s.recentCategories.slice(-2).includes(e.category));if(fresh.length)pool=fresh;}
 const min=Math.min(...pool.map(e=>s.eventSeen[e.id]?.count||0));pool=pool.filter(e=>(s.eventSeen[e.id]?.count||0)===min);
 const chosen=pick(pool);if(!chosen)return;
 s.eventSeen[chosen.id]={month:s.month,count:(s.eventSeen[chosen.id]?.count||0)+1};s.recentCategories.push(chosen.category);s.recentCategories=s.recentCategories.slice(-5);
 const event=JSON.parse(JSON.stringify(chosen));if(chosen.category==='committee')event.text=event.text.map((v,i)=>`${COMMITTEES[s.committee][i]}: ${v}`);
 ask(event);
}
function incidentEligible(e,trigger=null){
 const club=clubData();return (!e.trigger||e.trigger===trigger)&&(!e.once||!s.incidentSeen[e.id])&&(!e.singleOnly||!s.partner)&&(!e.partnerOnly||s.partner)&&(!e.requiresClub||!!club)&&(!e.sportsOnly||club?.[1]===0)&&(!e.cultureOnly||club?.[1]===1)&&(!e.requiresCommittee||s.committee!==null)&&(!e.clubs||e.clubs.includes(s.club))&&(!e.courses||e.courses.includes(s.course))&&(!e.minYear||year()>=e.minYear)&&(!e.maxYear||year()<=e.maxYear)&&(e.minMonth===undefined||s.month>=e.minMonth)&&(!e.afterTrip||s.tripCompleted)&&(!e.months||e.months.includes(month()))&&(!e.maxAcademic||s.stats.academic<=e.maxAcademic);
}
function incidentEvent(){
 const eligible=INCIDENTS.filter(incidentEligible),unseen=eligible.filter(e=>!s.incidentSeen[e.id]);let pool=unseen.length?unseen:eligible;
 const youthPool=pool.filter(e=>e.group==='youth');
 if(youthPool.length&&Math.random()<.35)pool=youthPool;
 else{const clubPool=pool.filter(e=>e.id.startsWith('club-scene-')||e.id==='club-study-drop');if(s.club&&clubPool.length&&Math.random()<.42)pool=clubPool;}
 const draw=Math.random(),desired=draw<.44?'lucky':draw<.82?'mishap':'life';const preferred=pool.filter(e=>e.kind===desired);if(preferred.length)pool=preferred;
 const minimum=Math.min(...pool.map(e=>s.incidentSeen[e.id]||0));pool=pool.filter(e=>(s.incidentSeen[e.id]||0)===minimum);
 const event=pick(pool);if(!event)return;return recordIncident(event);
}
function contextualYouthEvent(trigger){const pool=INCIDENTS.filter(e=>e.group==='youth'&&e.trigger===trigger&&incidentEligible(e,trigger));if(pool.length)return recordIncident(pick(pool));}
function recordIncident(event){
 s.incidentSeen[event.id]=(s.incidentSeen[event.id]||0)+1;
 const entry=log(event.title,event.text,event.effects);entry.eventId=event.id;entry.kind=event.kind;entry.mode='auto';if(event.info)entry.info=event.info;if(event.facility)entry.facility=event.facility;
 if(event.train)s.clubSkill=clamp(s.clubSkill+event.train);save();return entry;
}
function remedialEvent(){const task=s.remedial.shift(),names=task.subjects.map(id=>SUBJECTS[id]);ask({id:`remedial-${task.report}`,category:'study',forceAuto:true,subjects:task.subjects,title:L('赤点教科の補講','Extra lessons for failed subjects','不及格科目补习'),text:L(`${names.map(n=>n[0]).join('・')}で50点に届きませんでした。放課後の補講で、間違えた問題と提出課題を確認します。過去の成績は変わりませんが、次の試験で同じ内容に取り組みやすくなります。`,`You scored below 50 in ${names.map(n=>n[1]).join(', ')}. Extra lessons review mistakes and assignments. Past scores stay the same, but future performance can improve.`,`${names.map(n=>n[2]).join('、')}未达到50分。课后补习将复习错题与作业，不改变历史成绩，但有助于之后考试。`),options:[{label:L('先生と一問ずつ確認する','Review each question with the teacher','与老师逐题确认'),effects:{academic:3,energy:-6},action:'remedial'},{label:L('確認プリントに取り組む','Complete the review worksheet','完成复习练习'),effects:{academic:2,energy:-4},action:'remedial'}]});}
function campEvent(){return {id:'makino-play',info:'council',...ev(L('マキノ合宿で寸劇を作ろう','Making a short play at Makino camp','在牧野合宿创作短剧'),L('入学後のマキノ合宿では、クラスで寸劇を作ります。短い準備時間で台本、配役、小道具を決めるので、どの担当をするか相談しましょう。','At the entrance camp, your class prepares a short play. You have limited time to decide the script, cast and props. Choose your role.','入学后的牧野合宿需要全班制作短剧，在短时间内决定剧本、角色和道具，商量自己的职责吧。'),[opt(L('役者として練習に参加する','Rehearse as an actor','作为演员参加排练'),{leadership:3,social:2,energy:-4}),opt(L('台本と進行を考える','Work on the script and schedule','构思剧本与流程'),{academic:2,leadership:2}),opt(L('小道具と出入りの確認を担当する','Check props and entrances','负责道具与出入场确认'),{social:2,leadership:1,energy:-2})])};}
function tripEvent(){return {id:'trip-join',info:'council',...ev(L('修学旅行実行委員を募集','School-trip committee recruitment','招募修学旅行执行委员'),L('修学旅行では、実行委員が目的や行程を考え、参加者の意見をまとめます。ゲームでは希望の聞き取りや予算の検討にも参加できます。','Trip representatives help set the purpose and itinerary and gather classmates’ views. In the game, help with preferences and budgets.','修学旅行执行委员参与制定目的、行程并汇总同学意见。游戏中也可参与意愿调查与预算讨论。'),[opt(UI.tripJoin,{leadership:2,social:2},null,'trip'),opt(UI.tripEnjoy,{social:1,energy:3})])};}
function focusEvent(){dailyEvent();}
function dailyEvent(){
 if(s.stats.energy<24){selectEpisode('health');return;}
 if(s.partner&&s.month-s.lastDecisionMonth>=3&&Math.random()<.06){ask({id:`relationship-${s.month}`,category:'relationship',title:L('休日の予定を相談','Planning the weekend together','商量周末安排'),text:L('一緒に出かける約束と課題の締切が重なった。相手にも予定を伝えて、無理のない過ごし方を考える。','A date and an assignment deadline overlap. Talk about your plans and find a workable balance.','约会与作业截止日期重叠，和对方沟通安排，找到合适的平衡。'),options:[opt(L('先に課題を終えてから会う','Finish the work before meeting','先完成作业再见面'),{academic:1,social:2,energy:-3}),opt(L('別の日に変更してもらう','Suggest another day','提议改日见面'),{leadership:1,energy:3}),opt(L('今後の付き合い方を話し合う','Discuss your relationship','讨论今后的关系'),{social:-2,energy:-3},null,'breakup')]});return;}
 if(!s.partner&&s.month-s.lastDecisionMonth>=3&&s.stats.social>=38&&!s.eventSeen['relationship-start']&&Math.random()<.10){s.eventSeen['relationship-start']={month:s.month,count:1};ask({id:'relationship-start',category:'relationship',title:L('放課後に告白された','A confession after class','放学后收到告白'),text:L('よく話すクラスメイトから、付き合ってほしいと言われた。自分の気持ちを伝えよう。','A classmate asks if you would like to go out. Tell them how you feel.','经常聊天的同学提出交往，表达自己的想法吧。'),options:[opt(L('付き合う','Start dating','开始交往'),{social:3,energy:5},null,'partner'),opt(L('友達でいたいと伝える','Say you want to remain friends','希望继续做朋友'),{social:1})]});return;}
 if(s.club&&s.month>=3&&![7,12,2].includes(month())&&Math.random()<.12&&!s.logs.some(l=>l.eventId===`contest-${year()}`)){ask({id:`contest-${year()}`,category:'club',title:L('大会・発表会への参加','Entering a competition or showcase','参加比赛或展演'),text:L('部活で練習してきた内容を試す機会が来た。出場するか、今回は準備を続けるかを決める。','Your club has a chance to put its practice to the test. Enter or continue preparing.','社团迎来检验练习成果的机会，决定参加还是继续准备。'),options:[opt(L('大会・発表会に参加する','Enter the event','参加活动'),{},null,'contest'),opt(L('基礎練習を続ける','Continue foundational practice','继续基础练习'),{energy:-3},null,'train')]});return;}
 if(Math.random()<.78)incidentEvent();else selectEpisode();
}
function prepareDestination(){if(s.destination)return;const eligible=s.toefl.some(e=>e.score>400);s.destination=eligible?(Math.random()<.9?'rits':'other'):'retry';}
function renderFaculty(){modal(modalHead(u('facultyChoice'),'THE NEXT CHAPTER')+`<p>${u('facultyIntro')}</p><h3>${u(s.destination)}</h3>${s.destination==='rits'?choices(FACULTIES.map(f=>({label:f[1],text:f[2]})),null,true):`<p>${t(s.destination==='other'?L('別の大学で、関心を追いかける道を選んだ。','You choose to pursue your interests at another university.','选择在其他大学继续追寻兴趣。'):L('ゲーム内の英語条件はまだ未達。春に向けて、準備を続けていく。','The game’s English condition is not yet met. Your preparation continues toward spring.','游戏内英语条件尚未达成，向着春天继续准备。'))}</p><button class="button" id="futureDone">${u('next')}</button>`}`,true);if(s.destination==='rits')bindChoices(i=>{s.faculty=FACULTIES[i][0];log(UI.future,L(`立命館大学 ${FACULTIES[i][1][0]}へ。${FACULTIES[i][2][0]}`,`Ritsumeikan University · ${FACULTIES[i][1][1]}. ${FACULTIES[i][2][1]}`,`立命馆大学 ${FACULTIES[i][1][2]}。${FACULTIES[i][2][2]}`),{leadership:3});finishPending();});else $('futureDone').onclick=()=>{log(UI.future,UI[s.destination]);finishPending();};}
function finalScore(){const reports=s.reports||[];const regular=Math.round((reports.length?reports.reduce((sum,e)=>sum+e.average,0)/reports.length:0)*6);const aptitude=s.aptitude||0;const best=Math.max(0,...s.toefl.map(e=>e.score));const bonus=best>=430?Math.min(150,best-400):0;return{regular,aptitude,bonus,total:regular+aptitude+bonus};}
function renderGraduation(){const scores=finalScore(),faculty=FACULTIES.find(f=>f[0]===s.faculty);$('app').innerHTML=`<div class="graduate"><section class="graduate-hero"><span class="eyebrow">THE END OF A CHAPTER. THE START OF ANOTHER.</span><h1>${esc(s.name)}<br>${u('graduation')}</h1><p>${u('graduationSub')}</p></section>${scene('graduation','game-scene')}<section class="diploma"><div><span class="eyebrow" style="color:#d9aaa7">${u('score')}</span><div class="big-score">${scores.total}<small> / 1150</small></div><p>${u('regularScore')} ${scores.regular} / 600<br>${u('aptitude')} ${scores.aptitude} / 400<br>${u('toeflScore')} ${scores.bonus} / 150</p></div><div><span class="eyebrow" style="color:#d9aaa7">${u('future')}</span><h2 style="margin-top:20px">${u(s.destination||'retry')}</h2>${faculty?`<h3>${t(faculty[1])}</h3><p>${t(faculty[2])}</p>`:''}<p>${clubName()} / ${esc(s.course)}</p></div></section><p class="meta" style="margin-top:18px">${u('scoreFormula')}</p>${teacherCommentMarkup()}<div class="graduation-grid"><section class="panel"><h3>${u('achievements')}</h3>${s.prizes.length?s.prizes.map(p=>`<p>${dateLabel(p.month)}<br>${t(p.title)}</p>`).join(''):`<p>${u('noPrize')}</p>`}<p>${clubName()}</p></section><section class="panel"><h3>${t(L('あの日から、ここまで。','Look how far you have come.','从那天到今天。'))}</h3>${['academic','athletic','leadership','english','social'].map(k=>`<div class="progress-line" style="margin-bottom:12px"><span>${u(k)}</span><div class="bar"><i style="width:${s.stats[k]}%"></i></div><span>${s.initial[k]} → ${s.stats[k]}</span></div>`).join('')}</section></div><div class="actions" style="margin:35px 0"><button class="button red" id="download">${u('download')}</button><button class="button light" id="restart">${u('restart')}</button><button class="text-button" id="finalGrades">${u('transcript')}</button></div><h2>${u('journey')}</h2>${[1,2,3].map(y=>`<div class="year-heading">${gradeLabel(y)}</div><div class="timeline">${s.logs.filter(l=>Math.floor(l.month/12)+1===y).map(l=>eventMarkup(l)).join('')}</div>`).join('')}</div>`;$('download').onclick=()=>download(s);$('restart').onclick=()=>openOverlay('reset');$('finalGrades').onclick=()=>openOverlay('grades');}
function teacherComments(){
 const reports=s.reports||[],first=reports[0]?.average??s.initial.academic,last=reports.at(-1)?.average??s.stats.academic;
 const comments=[L('卒業おめでとうございます。入学から今日までの3年間、授業や行事を通して、いろいろな経験を重ねてきましたね。成績と活動の記録を見ながら、あなたの歩みを振り返りました。','Congratulations on your graduation. Over these three years, you have gained many experiences in lessons and school events. Looking through your grades and activities, I have reflected on your journey.','恭喜毕业。从入学到今天，你在课堂与学校活动中积累了许多经历。看着成绩与活动记录，我回顾了你的三年历程。')];
 if(last-first>=8)comments.push(L('成績表を見比べると、入学当初からの伸びがよくわかります。少しずつ取り組んできたことが、結果につながりましたね。これからも、自分に合う学び方を大切にしてください。','Your reports show clear progress since your first year. Your efforts have gradually led to results. Keep discovering the ways of learning that work for you.','对比成绩单，可以看出你入学以来的进步。日积月累的努力逐渐有了成果。今后也请珍惜适合自己的学习方式。'));
 else if(last>=80)comments.push(L('最後の学期まで、高い水準の成績を残しましたね。学んだことを自分の言葉で説明したり、新しい疑問につなげたりして、これからも理解を深めていってください。','You finished school with strong grades. Continue deepening your understanding by explaining what you learn in your own words and asking new questions.','直到最后一学期，你都取得了较好的成绩。今后也请尝试用自己的语言解释所学，并从中提出新的问题。'));
 else if(last<50)comments.push(L('勉強では、思うような結果にならないこともあったと思います。成績だけで3年間の価値が決まるわけではありません。苦手なことは一人で抱え込まず、周りに相談しながら取り組んでいきましょう。','Studying may not always have brought the results you hoped for. Grades do not define the value of these three years. When something is difficult, seek support and take it one step at a time.','学习中也许有未能取得理想成绩的时候，但成绩不能决定这三年的价值。面对薄弱之处，不必独自承担，可以向身边的人求助，一步步努力。'));
 else comments.push(L('3年間の成績には、得意なことも、これから伸ばせることも表れています。結果を振り返って次の取り組みを考える経験を、卒業後の学びにも生かしてください。','Your reports show both strengths and room to grow. Use the experience of reflecting on results and planning your next steps in your learning after graduation.','三年的成绩既展现了你的长处，也留下了继续成长的空间。请把回顾结果、思考下一步的经验，运用到毕业后的学习中。'));
 if(s.club){const name=clubName();comments.push(s.prizes.length?L(`${name}では、大会・発表会で成果を残しましたね。結果を喜ぶ気持ちと一緒に、そこまでの練習や周りの支えも覚えていてください。`, `In ${name}, you earned recognition at a competition or showcase. Alongside the result, remember the practice and support that helped you reach it.`, `在${name}的比赛或展演中，你取得了成果。享受成绩的同时，也请记住之前的练习与周围人的支持。`):L(`${name}に所属し、授業とは違う形で学校生活に関わりましたね。うまくいったことも難しかったことも、これから自分の得意なことや大切にしたいことを考える材料になるはずです。`, `Through ${name}, you took part in school life beyond lessons. Both the successes and difficulties can help you discover your strengths and what matters to you.`, `通过${name}，你在课堂之外参与了校园生活。无论顺利还是困难的经历，都能帮助你认识自己的长处与珍视的事物。`));}
 if(s.committees?.length){const role=COMMITTEES[s.committees.at(-1).id];if(role)comments.push(L(`${t(role)}など、クラスの役割も経験しました。学校生活が多くの人の仕事で成り立っていることを、次の場所でも思い出してもらえたらと思います。`, `You also took on classroom responsibilities, including ${t(role)}. I hope you remember how many people's contributions support a community.`, `你也承担过${t(role)}等班级职责。希望到新的环境后，你仍能记得，集体生活离不开许多人的付出。`));}
 if(s.year3Course&&s.year3Course.from!==s.year3Course.to)comments.push(L(`高3では${s.year3Course.from}から${s.year3Course.to}へコースを変更しましたね。自分の関心や進路を考えて選んだ経験を、これからの選択にも生かしてください。`, `You changed from ${s.year3Course.from} to ${s.year3Course.to} for your final year. Carry that experience of considering your interests and future into the choices ahead.`, `高三时，你从${s.year3Course.from}转入了${s.year3Course.to}。请将根据兴趣与未来方向作出选择的经验，运用到今后的人生中。`));
 comments.push(L('卒業後も、すべてをすぐに決めなくて大丈夫です。立命館で出会った人や経験を大切にしながら、自分のペースで進んでください。これからのあなたを応援しています。','You do not need to have everything figured out after graduation. Value the people and experiences you found at Ritsumeikan, and move forward at your own pace. I wish you well in your next chapter.','毕业后，不必急着决定一切。珍惜在立命馆遇见的人与经历，按照自己的节奏前进。我会为今后的你加油。'));
 return comments.map(c=>t(c));
}
function teacherCommentMarkup(){return `<section class="teacher-letter" aria-labelledby="teacherHeading"><span class="eyebrow">A LETTER FOR YOUR NEXT CHAPTER</span><h2 id="teacherHeading">${t(L('担任の先生から、あなたへ','A message from your homeroom teacher','班主任给你的话'))}</h2><p class="teacher-recipient">${esc(s.name)}${t(L('さんへ',',','同学：'))}</p>${teacherComments().map(p=>`<p>${esc(p)}</p>`).join('')}<p class="teacher-signature">${t(L('3年間を振り返って ― 担任より','Reflecting on three years — Your homeroom teacher','回顾三年时光 —— 班主任'))}</p></section>`;}
function download(record){if(!record)return;const data={...record,exportedAt:new Date().toISOString(),scoring:'mean of term reports * 6 + aptitude + (best TOEFL >= 430 ? best TOEFL - 400 : 0)'};const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download=`ritsumeikan-days-${record.name.replace(/[<>:"/\\|?*]/g,'')}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
function importImage(input){const file=input.files[0];if(!file)return;if(file.size>2*1024*1024||!['image/png','image/jpeg','image/webp'].includes(file.type)){toast(u('imageError'));return;}const reader=new FileReader();reader.onload=()=>{const previous={...images};images[input.dataset.art]=reader.result;try{localStorage.setItem(ART_KEY,JSON.stringify(images));render();}catch{images=previous;toast(u('imageError'));}};reader.readAsDataURL(file);}
$('language').onchange=e=>{lang=e.target.value;localStorage.setItem('rits-days-lang',lang);render();};$('guideButton').onclick=()=>openOverlay('guide');
document.addEventListener('click',e=>{const annual=e.target.closest?.('[data-open-annual]');if(annual){openOverlay('annual',{year:Number(annual.dataset.openAnnual)});return;}const button=e.target.closest?.('[data-open-report]');if(button)openOverlay('pastReport',{index:Number(button.dataset.openReport)});});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay&& !['enroll','reset'].includes(overlay.type))closeOverlay();if(e.key==='Tab'&&$('modalRoot').firstChild){const nodes=[...$('modalRoot').querySelectorAll('button,input,select,a[href]')].filter(x=>!x.disabled);if(nodes.length){let first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&document.activeElement===first){last.focus();e.preventDefault();}else if(!e.shiftKey&&document.activeElement===last){first.focus();e.preventDefault();}}}});
document.addEventListener('visibilitychange',()=>{lastTick=performance.now();save();});window.addEventListener('beforeunload',save);setInterval(save,5000);setInterval(()=>{const now=performance.now(),dt=Math.min((now-lastTick)/1000,.5);lastTick=now;tick(dt);},100);render();
