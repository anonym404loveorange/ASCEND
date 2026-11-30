'use strict';
const KEY='ritual.app.v1';
const SKINCARE_PLAN='2026-10-26';
const LOOKS_PLAN='2026-11-01';
const MORNING_PLAN='2026-11-01';
const DAYS=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
const SHORT=['MO','DI','MI','DO','FR','SA','SO'];
const NAV=[['heute','Heute','sun'],['woche','Wochenplan','calendar'],['skincare','Skincare','drop'],['haare','Haare','waves'],['looks','Looks','spark'],['habits','Habits','calendar'],['eigene','Eigene Routinen','grid'],['produkte','Produkte','bottle']];
const paths={spark:'<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',moon:'<path d="M20 14a8 8 0 0 1-10-10 8 8 0 1 0 10 10Z"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h2m4 0h2m-8 4h2"/>',drop:'<path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11Z"/>',waves:'<path d="M4 6c4-4 12 4 16 0M4 12c4-4 12 4 16 0M4 18c4-4 12 4 16 0"/>',grid:'<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/>',bottle:'<path d="M9 3h6v5l3 3v10H6V11l3-3Z"/><path d="M9 6h6M6 14h12"/>',settings:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2" fill="currentColor"/><circle cx="15" cy="17" r="2" fill="currentColor"/>',check:'<path d="m5 12 4 4 10-10"/>',plus:'<path d="M12 5v14M5 12h14"/>',arrow:'<path d="M5 12h14m-5-5 5 5-5 5"/>',left:'<path d="m14 6-6 6 6 6"/>',right:'<path d="m10 6 6 6-6 6"/>',up:'<path d="m6 14 6-6 6 6"/>',down:'<path d="m6 10 6 6 6-6"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',edit:'<path d="m15 4 5 5M4 20l5-1L20 8a2 2 0 0 0-5-5L4 14Z"/>',trash:'<path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',history:'<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6m3-3v6l4 2"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',pause:'<path d="M9 5v14M15 5v14"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>'};
const icon=name=>`<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name]||paths.grid}</svg>`;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random().toString(36).slice(2)}`;
const localDate=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const parseDate=s=>new Date(`${s}T12:00:00`);
const weekday=s=>(parseDate(s).getDay()+6)%7;
const addDays=(s,n)=>{const d=parseDate(s);d.setDate(d.getDate()+n);return localDate(d)};
const formatDate=(s,options={day:'numeric',month:'long',year:'numeric'})=>parseDate(s).toLocaleDateString('de-CH',options);
function skincareRoutines(products){
 const definitions=[['Anua Cleanser','Reinigung'],['120H Hydrator','Feuchtigkeitspflege'],['Azelderm 20 %','Behandlung'],['Beauty of Joseon SPF','Sonnenschutz'],['Acnelyse 0,025 %','Behandlung'],['GHK-Cu Serum','Serum'],['Feuchtigkeitscreme','Feuchtigkeitscreme']];
 const planProducts=definitions.map(([name,category])=>{
  let product=products.find(p=>p.name===name);
  if(!product){product={id:uid(),name,category};products.push(product)}
  return product;
 });
 const routine=(id,name,time,days,items)=>({id:`skincare-2026-10-24-${id}`,name,category:'Skincare',time,days,tasks:items.map((item,i)=>{
  const product=typeof item==='number'?planProducts[item]:null;
  return {id:`step-${i}`,name:product?product.name:item,productId:product?.id||''};
 })});
 return [
  routine('morning','Morgenpflege','Morgen',[0,1,2,3,4,5,6],[0,1,2,3]),
  routine('acnelyse','Abendpflege · Acnelyse','Abend',[0,3],[0,'Haut komplett trocknen lassen',1,4,6]),
  routine('serum','Abendpflege · GHK-Cu','Abend',[1,2,4,5],[0,1,5,6]),
  routine('recovery','Recovery-Abend','Abend',[6],[0,1,6])
 ];
}
function eveningSteps({night,reading,bed}){
 return [
  {id:'night',name:'Night Shift einschalten',details:night,productId:''},
  {id:'reading',name:'15 Min. Buch lesen',details:reading,productId:''},
  {id:'bed',name:'Ins Bett',details:bed,productId:''}
 ].sort((a,b)=>a.details.localeCompare(b.details));
}

function scheduledTasks(value,date){
 const routines=[...value.routines];
 if(value.evening){
  routines.push({
   id:'evening-checklist-v1',name:'Abendroutine',category:'Abendroutine',time:'Abend',
   days:value.evening.days,tasks:eveningSteps(value.evening)
  });
 }
 return routines.filter(r=>r.days.includes(weekday(date))).flatMap(r=>r.tasks.map((t,i)=>({key:`${esc(r.id)}/${t.id}`,taskId:t.id,routineId:r.id,name:t.name,category:r.category,time:r.time,routineName:r.name,productId:t.productId,details:t.details||'',step:i+1,done:false})));}
function applySkincarePlan(value){
 if(value.skincarePlan===SKINCARE_PLAN)return value;
 if(value.skincarePlan==='2026-10-24'){
  // This update only appends the final evening step; retain saved edits and IDs.
  let cream=value.products.find(p=>p.name==='Feuchtigkeitscreme');
  if(!cream){cream={id:uid(),name:'Feuchtigkeitscreme',category:'Feuchtigkeitscreme'};value.products.push(cream)}
  value.routines.filter(r=>r.category==='Skincare'&&r.time==='Abend').forEach(r=>{
   const existing=r.tasks.find(t=>t.name===cream.name);
   r.tasks=r.tasks.filter(t=>t.name!==cream.name);
   r.tasks.push(existing||{id:uid(),name:cream.name,productId:cream.id});
  });
 }else{
  const routines=skincareRoutines(value.products);
  value.routines=[...routines,...value.routines.filter(r=>r.category!=='Skincare')];
 }
 // Keep past journal entries intact and carry over checks for unchanged steps.
 const start=localDate();
 Object.entries(value.history).filter(([date])=>date>=start).forEach(([date,row])=>{
  const checks=new Map(row.tasks.map(t=>[t.key,t.done]));
  const skincareChecks=new Set(row.tasks.filter(t=>t.category==='Skincare'&&t.done).map(t=>`${t.time}/${t.name}`));
  row.tasks=scheduledTasks(value,date).map(t=>({...t,done:t.category==='Skincare'?skincareChecks.has(`${t.time}/${t.name}`):checks.get(t.key)||false}));
 });
 value.skincarePlan=SKINCARE_PLAN;
 return value;
}

function applyLooksPlan(value){
 if(value.looksPlan===LOOKS_PLAN)return value;
 if(!value.categories.includes('Looks'))value.categories.push('Looks');
 const task=(id,name,details)=>({id,name,details,productId:''});
 const routines=[
  {id:'looks-jawline-v1',name:'Jawline',category:'Looks',time:'Abend',days:[0,1,2,3,4,5,6],notes:'',videoUrl:'',tasks:[
   task('chin-tucks-up-down','Chin Tucks Up & Down','3 Sätze × 10–20 Wiederholungen\nLangsam bewegen, ohne den Kopf stark zu überstrecken.'),
   task('chin-tucks-resistance','Chin Tucks with Resistance','3 Sätze × 10–20 Wiederholungen\nJeweils 5 Sekunden mit leichtem Widerstand halten.'),
   task('neck-curls-chin-tucks','Neck Curls + Chin Tucks','3 Sätze × 10–20 Wiederholungen\nKinn einziehen und Kopf nur leicht anheben, ohne zu ziehen oder zu pressen.')
  ]},
  {id:'looks-posture-v1',name:'Posture Fix',category:'Looks',time:'Morgen',days:[0,1,2,3,4,5,6],notes:'',videoUrl:'',tasks:[
   task('posture-fix','Posture Fix','Deine Morgenroutine. Video unten ergänzen; weitere Schritte unter „Bearbeiten“ hinzufügen.')
  ]}
 ];
 routines.forEach(r=>{if(!value.routines.some(existing=>existing.id===r.id))value.routines.push(r)});
 Object.entries(value.history).filter(([date])=>date>=localDate()).forEach(([date,row])=>{
  const checks=new Map(row.tasks.map(t=>[t.key,t.done]));
  row.tasks=scheduledTasks(value,date).map(t=>({...t,done:checks.get(t.key)||false}));
 });
 value.looksPlan=LOOKS_PLAN;
 return value;
}
function applyMorningPlan(value){
 if(value.morningPlan===MORNING_PLAN)return value;
 if(!value.routines.some(r=>r.id==='morning-start-v1'))value.routines.push({
  id:'morning-start-v1',name:'Morgenstart',category:'Eigene Routine',time:'Morgen',days:[0,1,2,3,4,5,6],tasks:[
   {id:'wake-up',name:'Aufstehen',productId:''},
   {id:'coffee',name:'Kaffee',productId:''},
   {id:'ice',name:'Eis reiben · 1 Minute',productId:''}
  ]
 });
 Object.entries(value.history).filter(([date])=>date>=localDate()).forEach(([date,row])=>{
  const checks=new Map(row.tasks.map(t=>[t.key,t.done]));
  row.tasks=scheduledTasks(value,date).map(t=>({...t,done:checks.get(t.key)||false}));
 });
 value.morningPlan=MORNING_PLAN;
 return value;
}
function applyUpdates(value){
 if(value.ascendPlan!=='2026-11-30'){
 const old=value.routines;
 const jaw=old.find(r=>r.id==='looks-jawline-v1')||{};
 const all=[0,1,2,3,4,5,6], mwf=[0,2,4], weekdays=[0,1,2,3,4];
 const make=(id,name,category,time,days,items)=>({id,name,category,time,days,tasks:items.map((name,i)=>({id:'step-'+i,name,productId:value.products.find(p=>p.name===name)?.id||'',details:old.flatMap(r=>r.tasks).find(t=>t.name===name)?.details||''}))});
 const skin=skincareRoutines(value.products);
 const base=['Anua Cleanser','120H Hydrator'];
 const end=['Feuchtigkeitscreme','Zahnpflege'];
 const plan=[make('asc-morning','Morgenpflege','Skincare','Morgen',all,[...base,'Azelderm 20 %','Beauty of Joseon SPF','Zahnpflege','Haarstyling']),make('asc-acn','Abendpflege · Acnelyse','Skincare','Abend',[0,3],[...base,'Acnelyse 0,025 %',...end]),make('asc-serum','Abendpflege · GHK-Cu','Skincare','Abend',[1,2,4],[...base,'GHK-Cu Serum',...end]),make('asc-recovery','Abendpflege · Recovery','Skincare','Abend',[5,6],[...base,...end]),make('asc-hair','Haarpflege','Haare','Abend',weekdays,['Haaröl','Kopfhautmassage']),make('asc-roller','Dermaroller · vorläufig','Haare','Abend',mwf,['Dermaroller (vorläufig)']),make('looks-jawline-v1','Jawline · Übungen','Looks','Abend',mwf,['Chin Tucks Up & Down','Chin Tucks Resistance','Neck Curls + Chin Tucks']),make('asc-gum','Jawline · Gum','Looks','Abend',[0,1,2,3],['Jawline Gum']),make('asc-gua','Jawline · Gua Sha','Looks','Abend',all,['Gua Sha'])];
 plan[5].tasks[0].details='Vorläufig / optional – Häufigkeit und Verträglichkeit zuerst klären.';
 plan[6].notes=jaw.notes||'';plan[6].videoUrl=jaw.videoUrl||'';
 plan[6].tasks[1].details=jaw.tasks?.find(t=>t.id==='chin-tucks-resistance')?.details||'';
 value.routines=[...plan,...old.filter(r=>!['Skincare','Haare','Looks'].includes(r.category)&&r.id!=='morning-start-v1')];
 if(!value.categories.includes('Looks'))value.categories.push('Looks');
 if(!value.evening)value.evening={days:[],night:'22:00',reading:'22:15',bed:'22:30'};
 else value.evening.days=[];
 for(const [date,row] of Object.entries(value.history)){if(date<localDate())continue;const done=new Set(row.tasks.filter(t=>t.done).map(t=>t.time+'/'+t.name));row.tasks=scheduledTasks(value,date).map(t=>({...t,done:done.has(t.time+'/'+t.name)}));}
 value.ascendPlan='2026-11-30';value.skincarePlan=SKINCARE_PLAN;
 }
 if(!value.evening){
  value.evening={days:[0,1,2,3],night:'22:00',reading:'22:15',bed:'22:30'};
  for(const [date,row] of Object.entries(value.history)){
   if(date<localDate())continue;
   const checks=new Map(row.tasks.map(task=>[task.key,task.done]));
   row.tasks=scheduledTasks(value,date).map(task=>({...task,done:checks.get(task.key)||false}));
  }
 }
 value.monthlyHabits??=[];
 return value;
}

function initialState(){
 const products=[{id:'p7',name:'Dermaroller 0,25 mm',category:'Haarpflege'},{id:'p8',name:'Haaröl',category:'Haarpflege'}];
 const task=p=>typeof p==='number'?{id:uid(),name:products[p].name,productId:products[p].id}:{id:uid(),name:p,productId:''};
 const routine=(name,days,items)=>({id:uid(),name,category:'Haare',time:'Abend',days,tasks:items.map(task)});
 const value={version:1,categories:['Skincare','Haare','Eigene Routine'],products,routines:[routine('Dermaroller & Haaröl',[0,4],[0,1,'Kopfhaut sanft massieren']),routine('Haaröl & Massage',[2,5],[1,'Kopfhaut sanft massieren'])],history:{},settings:{compact:false}};
 applyUpdates(value);
 value.products=[...products.filter(p=>p.category!=='Haarpflege'),...products.filter(p=>p.category==='Haarpflege')];
 return value;
}
const validTime=value=>typeof value==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(value);
const validGoal=value=>Number.isInteger(value)&&value>=1&&value<=999;

function validHabitState(value){
 const {evening,monthlyHabits}=value;
 if(evening!==undefined&&(!evening||!Array.isArray(evening.days)||evening.days.length>7||
  !evening.days.every(day=>Number.isInteger(day)&&day>=0&&day<=6)||
  ![evening.night,evening.reading,evening.bed].every(validTime)))return false;
 return monthlyHabits===undefined||(Array.isArray(monthlyHabits)&&monthlyHabits.every(habit=>
  habit&&typeof habit.id==='string'&&typeof habit.name==='string'&&habit.name.length<=100&&
  validGoal(habit.goal)&&habit.counts&&typeof habit.counts==='object'&&!Array.isArray(habit.counts)&&
  Object.entries(habit.counts).every(([month,count])=>/^\d{4}-(0[1-9]|1[0-2])$/.test(month)&&
   Number.isSafeInteger(count)&&count>=0)));
}

function renderHabits(){
 const month=today.slice(0,7);
 const heading=pageHead('Monatsziele','Habits',formatDate(today,{month:'long',year:'numeric'}),
  btn('Meine Einstellungen','navigate','settings','quiet','data-view="einstellungen"'));
 return heading+(state.monthlyHabits.length?`<div class="overview-grid">${state.monthlyHabits.map(habit=>{
  const count=habit.counts[month]??0;
  const progress=Math.min(100,Math.round(count/habit.goal*100));
  return `<article class="routine-card">
   <div class="card-top"><h2>${esc(habit.name)}</h2><strong>${count} / ${habit.goal}</strong></div>
   <div class="progress" role="progressbar" aria-label="${esc(habit.name)}" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100"><i style="width:${progress}%"></i></div>
   <div class="card-footer">
    <span>${count>=habit.goal?'Monatsziel erreicht':'Diesen Monat'}</span>
    <div class="habit-controls">
     <button type="button" class="icon-button" data-action="habit-adjust" data-id="${esc(habit.id)}" data-delta="-1" aria-label="${esc(habit.name)}: einen Eintrag abziehen" ${count===0?'disabled':''}>−</button>
     ${btn('+1 erledigt','habit-adjust','','primary',`data-id="${esc(habit.id)}" data-delta="1" aria-label="${esc(habit.name)}: einmal erledigt"`)}
    </div>
   </div>
  </article>`;
 }).join('')}</div>`:'<div class="empty">Unter „Meine Einstellungen“ kannst du dein erstes Monatsziel hinzufügen.</div>');
}

function renderHabitSettings(){
 const {days,night,reading,bed}=state.evening;
 return `<section class="settings-card">
  <h2>Abendroutine</h2>
  <form id="evening-form">
   <fieldset class="evening-days">
    <legend class="field-label">Wochentage</legend>
    <div class="days-picker">${SHORT.map((day,index)=>`<label><input type="checkbox" name="days" value="${index}" aria-label="${DAYS[index]}" ${days.includes(index)?'checked':''}><span>${day}</span></label>`).join('')}</div>
   </fieldset>
   <div class="evening-times">
    ${[['night','Night Shift',night],['reading','15 Min. lesen',reading],['bed','Ins Bett',bed]].map(([key,label,time])=>
     `<label class="field"><span>${label}</span><input type="time" name="${key}" value="${esc(time)}" required></label>`).join('')}
   </div>
   <button type="submit" class="button primary">Abendroutine speichern</button>
  </form>
  <div class="calendar-reminders">
   <h3>Kalender-Erinnerungen</h3>
   <p>Exportiere die gespeicherten Tage und Zeiten als wöchentliche Termine mit Hinweis zum Startzeitpunkt. Falls dein iPhone die Datei beim Öffnen nur anzeigt, sende sie dir als Mail-Anhang und importiere sie von dort.</p>
   <p>Wenn du den Plan änderst, entferne die bisherigen Terminserien im Kalender und importiere den neuen Export.</p>
   ${btn('Kalenderdatei herunterladen','evening-calendar','download','quiet',days.length?'':'disabled')}
   ${days.length?'':'<p class="help">Wähle und speichere zuerst mindestens einen Wochentag.</p>'}
  </div>
 </section>
 <section class="settings-card">
  <h2>Monatliche Habits</h2>
  ${state.monthlyHabits.map(habit=>`<div class="habit-setting-row">
   <span><strong>${esc(habit.name)}</strong><small>${habit.goal}× pro Monat</small></span>
   <div class="habit-controls">
    ${iconBtn('Habit bearbeiten','habit-edit','edit',`data-id="${esc(habit.id)}"`)}
    ${iconBtn('Habit löschen','habit-delete','trash',`data-id="${esc(habit.id)}"`)}
   </div>
  </div>`).join('')}
  ${btn('Habit hinzufügen','habit-add','plus')}
 </section>`;
}

function eveningCalendar(evening,now=new Date()){
 const weekdays=['MO','TU','WE','TH','FR','SA','SU'];
 const days=[...new Set(evening.days)].sort();
 const today=localDate(now);
 const clock=`${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
 const stamp=now.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const lines=[
  'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ASCEND//Abendroutine//DE',
  'CALSCALE:GREGORIAN','X-WR-CALNAME:ASCEND Abendroutine'
 ];
 for(const step of eveningSteps(evening)){
  let date=step.details<=clock?addDays(today,1):today;
  while(!days.includes(weekday(date)))date=addDays(date,1);
  lines.push(
   'BEGIN:VEVENT',
   `UID:ritual-evening-${step.id}@ritual-pflege.v1noir.chatgpt.site`,
   `DTSTAMP:${stamp}`,
   `DTSTART:${date.replace(/-/g,'')}T${step.details.replace(':','')}00`,
   `RRULE:FREQ=WEEKLY;BYDAY=${days.map(day=>weekdays[day]).join(',')}`,
   `SUMMARY:${step.name}`,
   'TRANSP:TRANSPARENT',
   'BEGIN:VALARM','TRIGGER:PT0S','ACTION:DISPLAY',
   `DESCRIPTION:${step.name}`,'END:VALARM','END:VEVENT'
  );
 }
 return [...lines,'END:VCALENDAR',''].join('\r\n');
}

function downloadEveningCalendar(){
 if(!state.evening.days.length)return;
 const file=new Blob([eveningCalendar(state.evening)],{type:'text/calendar;charset=utf-8'});
 const url=URL.createObjectURL(file);
 const link=document.createElement('a');
 link.href=url;
 link.download='Ritual-Abendroutine.ics';
 link.click();
 setTimeout(()=>URL.revokeObjectURL(url),30000);
}

function saveEvening(form){
 const data=new FormData(form);
 const evening={days:data.getAll('days').map(Number),night:data.get('night'),reading:data.get('reading'),bed:data.get('bed')};
 if(!validHabitState({evening}))return;
 state.evening=evening;
 syncSchedules();render();
 if(!storageProblem)toast('Abendroutine gespeichert.');
}

function openHabit(id=''){
 const habit=id?state.monthlyHabits.find(h=>h.id===id):{id:'',name:'',goal:1};
 if(!habit)return;
 showDialog(dialogFrame(id?'Habit bearbeiten':'Neuer Habit',`
  <input type="hidden" name="id" value="${esc(habit.id)}">
  <label class="field"><span>Name</span><input name="name" required maxlength="100" value="${esc(habit.name)}"></label>
  <label class="field"><span>Ziel pro Monat</span><input type="number" name="goal" required min="1" max="999" step="1" value="${habit.goal}"></label>
  <p class="form-error" id="form-error" hidden></p>`,
  `${btn('Abbrechen','close','','quiet')}<button type="submit" class="button primary">Speichern</button>`,'habit-form'));
}

function saveHabit(form){
 const data=new FormData(form);
 const id=data.get('id'),name=String(data.get('name')).trim(),goal=Number(data.get('goal'));
 if(!name||name.length>100||!validGoal(goal)){showError('Gib einen Namen und ein Monatsziel von 1 bis 999 ein.');return}
 const habit=state.monthlyHabits.find(h=>h.id===id);
 if(id&&!habit)return;
 if(habit){habit.name=name;habit.goal=goal}
 else state.monthlyHabits.push({id:uid(),name,goal,counts:{}});
 const saved=persist();
 closeDialog();render();
 if(saved)toast('Habit gespeichert.');
}

function adjustHabit(id,delta){
 checkDay();
 const habit=state.monthlyHabits.find(h=>h.id===id);
 if(!habit||![1,-1].includes(delta))return;
 const month=today.slice(0,7);
 const count=(habit.counts[month]??0)+delta;
 if(count<0||!Number.isSafeInteger(count))return;
 habit.counts[month]=count;
 persist();render();
 const control=[...document.querySelectorAll('[data-action="habit-adjust"]')].find(button=>
  button.dataset.id===id&&button.dataset.delta===String(count===0?1:delta));
 control?.focus({preventScroll:true});
}

let storageProblem=false;
function readState(){try{const raw=localStorage.getItem(KEY);if(raw){const value=JSON.parse(raw);validateState(value);if(value.skincarePlan!==SKINCARE_PLAN){try{const backupKey=`${KEY}.before-skincare-${SKINCARE_PLAN}`;if(!localStorage.getItem(backupKey))localStorage.setItem(backupKey,raw)}catch{}}return applyUpdates(value)}}catch(e){storageProblem=true}return initialState()}
let state=readState();let today=localDate();let selectedDate=today;let view=validView(location.hash.slice(1));let menuOpen=false;let draft=null;let productDraft=null;let returnFocus=null;let toastTimer;
function validView(v){return ['heute','woche','skincare','haare','looks','habits','eigene','produkte','einstellungen','verlauf'].includes(v)?v:'heute'}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));storageProblem=false;return true}catch(e){storageProblem=true;toast('Speichern nicht möglich. Bitte sichere deine Daten in den Einstellungen.');return false}}
function getTasks(date){return scheduledTasks(state,date)}
function syncDate(date){if(date<today&&state.history[date])return state.history[date];const old=state.history[date];const checks=new Map((old?.tasks||[]).map(t=>[t.key,t.done]));const tasks=getTasks(date).map(t=>({...t,done:checks.get(t.key)||false}));state.history[date]={tasks};return state.history[date]}
function dateTasks(date){return state.history[date]?.tasks||getTasks(date)}
function stats(tasks){const done=tasks.filter(t=>t.done).length;return {done,total:tasks.length,percent:tasks.length?Math.round(done/tasks.length*100):0}}
function toggleTask(date,key){const row=syncDate(date);const task=row.tasks.find(t=>t.key===key);if(!task)return false;task.done=!task.done;persist();render();document.querySelectorAll?.('[data-action="toggle"]').forEach(el=>{if(el.dataset.key===key&&el.dataset.date===date)el.focus({preventScroll:true})});const s=stats(row.tasks);if(s.total&&s.done===s.total)toast(date===today?'Heute alles erledigt.':`${formatDate(date)}: alles erledigt.`);return true}
function syncSchedules(){Object.keys(state.history).filter(d=>d>=today).forEach(syncDate);syncDate(today);persist()}
syncDate(today);persist();
function toast(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3200)}
const btn=(label,action,ico='',klass='',attrs='')=>`<button type="button" class="button ${klass}" data-action="${action}" ${attrs}>${ico?icon(ico):''}${label}</button>`;
const iconBtn=(label,action,ico,attrs='')=>`<button type="button" class="icon-button" aria-label="${esc(label)}" title="${esc(label)}" data-action="${action}" ${attrs}>${icon(ico)}</button>`;
function brand(){return '<div class="brand"><img class="brand-mark" src="assets/ascend-a-180-v2.png" width="44" height="44" alt=""><div><span class="brand-name">ASCEND</span><small>DEINE TÄGLICHE PFLEGE</small></div></div>'}
function navButton(id,label,ico){return `<button class="nav-button ${view===id?'active':''}" data-action="navigate" data-view="${id}" ${view===id?'aria-current="page"':''}>${icon(ico)}${label}</button>`}
function render(){
 document.body.classList.toggle('compact',state.settings.compact);
 const titles={heute:'Dein tägliches Ritual',woche:'Dein Rhythmus',skincare:'Deine Gesichtspflege',haare:'Deine Haarpflege',looks:'Gesicht & Haltung',habits:'Deine Monatsziele',eigene:'Deine Gewohnheiten',produkte:'Deine Pflegekollektion',einstellungen:'Ganz nach dir',verlauf:'Dein Rückblick'};
 const mobileItems=['heute','woche','skincare','looks'].map(id=>NAV.find(n=>n[0]===id));
 document.getElementById('app').innerHTML=`
 <header class="mobile-header">${brand()}${iconBtn('Alle Bereiche öffnen','menu','menu')}</header>
 <aside class="sidebar" aria-label="Hauptnavigation">${brand()}<div class="nav-label">Dein ASCEND</div><nav class="nav-list">${NAV.map(n=>navButton(...n)).join('')}</nav><div class="sidebar-bottom"><nav class="nav-list">${navButton('verlauf','Verlauf','history')}${navButton('einstellungen','Meine Einstellungen','settings')}</nav><div class="local-note">${icon('lock')}<span>Nur auf diesem Gerät gespeichert</span></div></div></aside>
 <main class="main ${view==='heute'?'today-main':''}" id="main" tabindex="-1"><div class="topline"><span><i class="crosshair" aria-hidden="true"></i>${titles[view]}</span><span>${SHORT[weekday(today)]}, ${formatDate(today,{day:'2-digit',month:'2-digit',year:'numeric'})}</span></div>
 ${storageProblem?'<div class="notice" role="alert">Deine Daten können gerade nicht gespeichert werden. Bitte exportiere eine Sicherung unter Einstellungen.</div>':''}${renderView()}
 <footer class="footer"><span>Ein Moment für dich. Jeden Tag.</span><button class="text-btn" data-action="navigate" data-view="verlauf">Dein Verlauf ${icon('history')}</button></footer></main>
 <nav class="mobile-nav" aria-label="Mobile Hauptnavigation">${mobileItems.map(([id,label,ico])=>`<button class="${view===id?'active':''}" data-action="navigate" data-view="${id}" ${view===id?'aria-current="page"':''}>${icon(ico)}<span>${label}</span></button>`).join('')}<button class="${!mobileItems.some(n=>n[0]===view)?'active':''}" data-action="menu" aria-haspopup="dialog">${icon('grid')}<span>Mehr</span></button></nav>`;
}
function pageHead(label,title,description='',actions=''){return `<header class="page-head"><div><span class="eyebrow">${label}</span><h1>${title}</h1>${description?`<p>${description}</p>`:''}</div>${actions?`<div class="head-actions">${actions}</div>`:''}</header>`}
function summary(tasks,date){const s=stats(tasks);return `<div class="summary"><div class="summary-label">${icon(s.total&&s.done===s.total?'check':'grid')}<div><strong>${s.total&&s.done===s.total?(date===today?'Heute alles erledigt':'Alles erledigt'):'Dein Fortschritt'}</strong><small>${s.done} / ${s.total} Aufgaben erledigt</small></div></div><div class="summary-track" role="progressbar" aria-label="Tagesfortschritt" aria-valuenow="${s.percent}" aria-valuemin="0" aria-valuemax="100"><i style="width:${s.percent}%"></i></div><div class="summary-number">${s.percent}<small>%</small></div></div>`}
let mobileSection = null;
function taskSection(title,ico,tasks,date,hair=false){
 if(!tasks.length)return '';
 const s=stats(tasks),names=[...new Set(tasks.map(t=>t.routineName))];
 const sectionKey=date+":"+title, expanded=mobileSection===sectionKey;
 return `<section class="routine-section ${expanded?'mobile-expanded':''} ${hair?'hair-section':''}" aria-label="${esc(title)}"><div class="section-heading"><div class="section-name">${icon(ico)}<h2>${esc(title)}</h2></div><span>${s.done} / ${s.total}</span></div><button class="mobile-section-toggle" data-action="section-toggle" data-section="${esc(sectionKey)}" aria-expanded="${expanded}"><span class="section-name">${icon(ico)}<strong>${esc(title)}</strong></span><span class="mobile-section-count">${s.done} / ${s.total}<span class="mobile-chevron">⌄</span></span></button><p class="section-caption">${names.map(esc).join(' · ')}</p><div class="progress"><i style="width:${s.percent}%"></i></div><div class="tasks">${tasks.map(t=>{const product=state.products.find(p=>p.id===t.productId);return `<button class="task ${t.done?'done':''}" data-action="toggle" data-date="${date}" data-key="${esc(t.key)}" role="checkbox" aria-checked="${t.done}" aria-label="${esc(t.name)}"><span class="check">${t.done?icon('check'):''}</span><span class="task-copy"><span class="task-name">${esc(t.name)}</span><span class="task-sub">${esc(product?.category||t.routineName)}</span>${t.details?`<span class="task-details">${esc(t.details)}</span>`:''}</span><span class="task-step">${String(t.step).padStart(2,'0')}</span></button>`}).join('')}</div></section>`;
}
function morningTasks(tasks){
 const morning=tasks.filter(t=>t.time==='Morgen');
 return [
  ...morning.filter(t=>t.routineId==='morning-start-v1'),
  ...morning.filter(t=>t.category==='Skincare'&&t.routineId!=='morning-start-v1'),
  ...morning.filter(t=>t.routineId==='looks-posture-v1'&&t.category!=='Skincare')
 ].map((t,i)=>({...t,step:i+1}));
}
function dayContent(date){
 const tasks=dateTasks(date),morning=morningTasks(tasks),morningKeys=new Set(morning.map(t=>t.key)),own=tasks.filter(t=>!['Skincare','Haare','Looks','Abendroutine'].includes(t.category)&&!morningKeys.has(t.key));
 return summary(tasks,date)+(tasks.length?`<div class="day-layout">${taskSection('MORGENROUTINE','sun',morning,date)}${taskSection('SKINCARE · ABEND','moon',tasks.filter(t=>t.category==='Skincare'&&t.time==='Abend'),date)}${taskSection('ABENDROUTINE','moon',tasks.filter(t=>t.routineId==='evening-checklist-v1'),date)}${taskSection('HAARE','waves',tasks.filter(t=>t.category==='Haare'),date,true)}${['Morgen','Abend'].map(time=>taskSection(`LOOKS · ${time.toUpperCase()}`,'spark',tasks.filter(t=>t.category==='Looks'&&t.time===time&&!morningKeys.has(t.key)),date)).join('')}${['Morgen','Abend'].map(time=>taskSection(`EIGENE ROUTINEN · ${time.toUpperCase()}`,'grid',own.filter(t=>t.time===time),date)).join('')}</div>`:`<div class="empty"><img src="assets/ascend-a-180-v2.png" alt="" width="64" height="64"><h2>Ein freier Moment.</h2><p>Für diesen Tag ist keine Routine geplant.</p>${btn('Routine hinzufügen','add-routine','plus','primary','data-category="Eigene Routine"')}</div>`);
}
let todayCategory=null;
function todayDashboard(){
 const tasks=dateTasks(today);
 const groups=[['morgen','Morgen','sun',tasks.filter(t=>t.category!=='Haare'&&t.category!=='Looks'&&t.time==='Morgen')],['abend','Abend','moon',tasks.filter(t=>t.category!=='Haare'&&t.category!=='Looks'&&t.time!=='Morgen')],['haare','Haarpflege','waves',tasks.filter(t=>t.category==='Haare')],['jawline','Jawline','spark',tasks.filter(t=>t.category==='Looks')]];
 const active=groups.find(g=>g[0]===todayCategory);
 const head=pageHead('Deine tägliche Pflege','Heute',`${DAYS[weekday(today)]}, ${formatDate(today)}`);
 if(active)return head+`<button class="today-back" data-action="today-category" data-category="">${icon('left')} Alle Routinen</button>`+(active[3].length?taskSection(active[1],active[2],active[3],today):'<p>Heute nicht geplant.</p>');
 return head+summary(tasks,today)+`<div class="today-tiles">${groups.map(([id,name,ico,items])=>{const s=stats(items);return `<button class="today-tile" data-action="today-category" data-category="${id}">${icon(ico)}<strong>${name}</strong><small>${items.length?`${s.done} / ${s.total} erledigt`:'Heute frei'}</small><span class="progress"><i style="width:${s.percent}%"></i></span></button>`}).join('')}</div>`;
}
function renderView(){if(view==='heute')return todayDashboard();
 if(view==='woche'){const monday=addDays(selectedDate,-weekday(selectedDate));return pageHead('Tag für Tag','Wochenplan',`${formatDate(monday,{day:'numeric',month:'long'})} – ${formatDate(addDays(monday,6))}`)+`<div class="week-control">${btn('Vorherige','week-prev','left','quiet')}<button class="text-btn" data-action="week-today">Diese Woche</button>${btn('Nächste','week-next','right','quiet')}</div><div class="week-strip">${SHORT.map((d,i)=>{const date=addDays(monday,i),s=stats(dateTasks(date));return `<button class="day-button ${selectedDate===date?'selected':''}" data-action="day" data-date="${date}" aria-pressed="${selectedDate===date}" aria-label="${DAYS[i]}, ${formatDate(date)}"><small>${d}${date===today?' ·':''}</small><strong>${parseDate(date).getDate()}</strong><span class="mini-progress"><i style="width:${s.percent}%"></i></span></button>`}).join('')}</div>`+dayContent(selectedDate)}
 if(view==='looks')return renderLooks();if(view==='habits')return renderHabits();if(['skincare','haare','eigene'].includes(view))return renderRoutines();if(view==='produkte')return renderProducts();if(view==='verlauf')return renderHistory();return renderSettings();}
function renderRoutines(){const category=view==='skincare'?'Skincare':view==='haare'?'Haare':null;const rows=state.routines.filter(r=>category?r.category===category:!['Skincare','Haare','Looks'].includes(r.category));return pageHead(category?'Deine Pflegeroutinen':'Raum für deine Gewohnheiten',category||'Eigene Routinen',`${rows.length} ${rows.length===1?'Routine':'Routinen'} · Dein persönlicher Rhythmus`,btn('Routine hinzufügen','add-routine','plus','',`data-category="${category||'Eigene Routine'}"`))+(!rows.length?`<div class="empty">${icon('grid')}<h2>Dein nächstes Ritual.</h2><p>Ob Zähne, Supplements oder Schlaf – hier ist Platz dafür.</p>${btn('Erste Routine hinzufügen','add-routine','plus','primary','data-category="Eigene Routine"')}</div>`:`<div class="overview-grid">${rows.map(r=>`<article class="routine-card"><div class="card-top"><div><span class="eyebrow">${esc(r.category)} / ${esc(r.time)}</span><h2>${esc(r.name)}</h2></div>${iconBtn('Routine löschen','delete-routine','trash',`data-id="${esc(r.id)}"`)}</div><div class="day-tags">${SHORT.map((d,i)=>`<span class="day-tag ${r.days.includes(i)?'on':''}" title="${DAYS[i]}: ${r.days.includes(i)?'geplant':'frei'}">${d}</span>`).join('')}</div><ol class="routine-list">${r.tasks.map((t,i)=>`<li><span>${String(i+1).padStart(2,'0')}</span>${esc(t.name)}</li>`).join('')}</ol><div class="card-footer"><span>${r.tasks.length} ${r.tasks.length===1?'Schritt':'Schritte'}</span><button class="text-btn" data-action="edit-routine" data-id="${esc(r.id)}">Bearbeiten ${icon('edit')}</button></div></article>`).join('')}</div>`)}

function safeVideoUrl(value){
 try{const url=new URL(String(value||'').trim());return ['http:','https:'].includes(url.protocol)&&!url.username&&!url.password?url.href:''}catch{return ''}
}
function videoLinkMarkup(value){
 const url=safeVideoUrl(value);
 return url?`<a class="text-btn" href="${esc(url)}" target="_blank" rel="noopener noreferrer">Video öffnen ${icon('arrow')}</a>`:value?'<span class="help">Bitte einen vollständigen Link mit https:// einfügen.</span>':'<span class="help">Noch kein Video hinterlegt.</span>';
}
function updateLooksField(id,field,value){
 const routine=state.routines.find(r=>r.id===id&&r.category==='Looks');
 if(!routine||!['notes','videoUrl'].includes(field)||typeof value!=='string'||value.length>(field==='notes'?10000:2048))return false;
 routine[field]=value;
 const saved=persist();
 const status=document.getElementById(`looks-status-${id}`);
 if(status)status.textContent=saved?'Gespeichert auf diesem Gerät':'Nicht gespeichert – bitte Daten sichern.';
 if(field==='videoUrl'){
  const link=document.getElementById(`looks-video-${id}`);
  if(link)link.innerHTML=videoLinkMarkup(value);
 }
 return saved;
}
function renderLooks(){
 const rows=state.routines.filter(r=>r.category==='Looks'),allTasks=dateTasks(today).filter(t=>t.category==='Looks');
 return pageHead('Gesicht & Haltung','Looks','Deine Übungen. Dein Rhythmus.',btn('Routine hinzufügen','add-routine','plus','','data-category="Looks"'))+
 summary(allTasks,today)+`<div class="looks-grid">${rows.map(r=>{
  const planned=r.days.includes(weekday(today)),tasks=allTasks.filter(t=>t.routineId===r.id),progress=stats(tasks);
  return `<article class="routine-card looks-card" aria-label="${esc(r.name)}"><div class="card-top"><div><span class="eyebrow">${icon(r.time==='Morgen'?'sun':'moon')} ${esc(r.time)} · ${r.days.length===7?'Täglich':r.days.map(d=>SHORT[d]).join(' / ')}</span><h2>${esc(r.name)}</h2></div><span class="looks-count">${planned?`${progress.done} / ${progress.total}`:'Pause'}</span></div>
  <p class="section-caption">${planned?'Heute · '+formatDate(today,{day:'numeric',month:'long'}):'Heute nicht geplant. Tage unter „Bearbeiten“ anpassen.'}</p>
  <div class="progress"><i style="width:${progress.percent}%"></i></div>
  <div class="tasks">${r.tasks.map((t,i)=>{
   const current=tasks.find(row=>row.taskId===t.id),done=current?.done||false;
   return `<button type="button" class="task ${done?'done':''}" data-action="toggle" data-date="${today}" data-key="${esc(current?.key||'')}" role="checkbox" aria-checked="${done}" aria-label="${esc(t.name)}" ${planned?'':'disabled'}><span class="check">${done?icon('check'):''}</span><span class="task-copy"><span class="task-name">${esc(t.name)}</span>${t.details?`<span class="task-details">${esc(t.details)}</span>`:''}</span><span class="task-step">${String(i+1).padStart(2,'0')}</span></button>`;
  }).join('')}</div>
  <div class="looks-notes"><label class="field"><span>Video-Link · ${esc(r.name)}</span><input type="url" data-looks-field="videoUrl" data-routine-id="${esc(r.id)}" value="${esc(r.videoUrl||'')}" placeholder="https://…" maxlength="2048" spellcheck="false" autocomplete="off"></label><div class="looks-video" id="looks-video-${esc(r.id)}">${videoLinkMarkup(r.videoUrl)}</div>
  <label class="field"><span>Notizen · ${esc(r.name)}</span><textarea data-looks-field="notes" data-routine-id="${esc(r.id)}" maxlength="10000" rows="3" placeholder="Deine Hinweise, Video-Zeitstempel oder Gedanken …">${esc(r.notes||'')}</textarea></label><p class="looks-save" id="looks-status-${esc(r.id)}" role="status">Notizen und Links werden automatisch auf diesem Gerät gespeichert.</p></div>
  <div class="card-footer"><span>${r.tasks.length} ${r.tasks.length===1?'Aufgabe':'Übungen'}</span><button class="text-btn" data-action="edit-routine" data-id="${esc(r.id)}">Bearbeiten ${icon('edit')}</button></div></article>`;
 }).join('')}</div>`+(!rows.length?'<div class="empty">Füge deine erste Looks-Routine hinzu.</div>':'');
}

function renderProducts(){return pageHead('Weniger. Aber bewusst.','Produkte',`${state.products.length} Produkte in deiner Pflegekollektion`,btn('Produkt hinzufügen','add-product','plus'))+(state.products.length?`<div class="products-grid">${state.products.map((p,i)=>{const count=state.routines.filter(r=>r.tasks.some(t=>t.productId===p.id)).length;return `<article class="product-card"><div class="card-top"><span class="product-index">${String(i+1).padStart(2,'0')} /</span><span class="eyebrow">${esc(p.category)}</span></div><h2>${esc(p.name)}</h2><div class="card-footer"><span>${count} ${count===1?'Routine':'Routinen'}</span><button class="text-btn" data-action="edit-product" data-id="${esc(p.id)}">Bearbeiten ${icon('edit')}</button></div></article>`}).join('')}</div>`:'<div class="empty">Noch keine Produkte. Füge dein erstes Produkt hinzu.</div>')}
function renderHistory(){
 const dates=Object.keys(state.history).filter(d=>d<=today).sort().reverse();let lastMonth='';
 return pageHead('Dein persönliches Pflegejournal','Verlauf','Deine Pflege, Tag für Tag.')+dates.map(date=>{
 const tasks=state.history[date].tasks,month=formatDate(date,{month:'long',year:'numeric'}),heading=month!==lastMonth?`<h2 class="history-month">${month}</h2>`:'';lastMonth=month;
 const s=stats(tasks),groups=[...new Set(tasks.map(t=>t.routineId))],finished=groups.filter(id=>tasks.filter(t=>t.routineId===id).every(t=>t.done)).length;
 return heading+`<button class="history-row" data-action="history-detail" data-date="${date}"><span class="history-date"><span class="date-number">${parseDate(date).getDate().toString().padStart(2,'0')}</span><span>${DAYS[weekday(date)]}${date===today?' · Heute':''}<small>${finished} / ${groups.length} Routinen erledigt</small></span></span><span class="history-times">${['Morgen','Abend'].map(time=>{const count=stats(tasks.filter(t=>t.time===time));return `<small>${time} ${count.done}/${count.total}</small>`}).join('')}</span><strong>${s.percent}<span> %</span></strong>${icon('right')}</button>`;
 }).join('');
}
function renderSettings(){return pageHead('Dein ASCEND, deine Regeln','Meine Einstellungen')+`<div class="settings-stack">${renderHabitSettings()}<section class="settings-card"><h2>Ansicht</h2><p>Wähle, wie viel Raum deine Aufgaben bekommen.</p><label class="switch-row"><input type="checkbox" id="compact" ${state.settings.compact?'checked':''}>Kompakte Aufgabenansicht</label></section><section class="settings-card"><h2>Eigene Kategorien</h2><p>Ordne deine Routinen so, wie sie zu deinem Alltag passen.</p>${btn('Kategorie hinzufügen','add-category','plus')}<div class="categories">${state.categories.map(c=>`<span class="category">${esc(c)}${!['Skincare','Haare','Looks','Eigene Routine'].includes(c)?`<button data-action="rename-category" data-category="${esc(c)}" aria-label="${esc(c)} umbenennen">${icon('edit')}</button><button data-action="delete-category" data-category="${esc(c)}" aria-label="${esc(c)} löschen">${icon('close')}</button>`:''}</span>`).join('')}</div></section><section class="settings-card"><h2>Deine Daten bleiben bei dir.</h2><p>Routinen, Produkte und Fortschritt werden in diesem Browser auf diesem Gerät gespeichert. Es gibt keine automatische Synchronisierung. Sichere deine Daten, bevor du Browserdaten löschst oder das Gerät wechselst.</p>${btn('Daten exportieren','export','download')}${btn('Sicherung importieren','import','', 'quiet')}<input id="import-file" type="file" accept="application/json,.json" hidden></section><section class="settings-card app-info"><span class="eyebrow">ASCEND AUF DEINEM IPHONE</span><h2>Deine Pflege. Direkt griffbereit.</h2><p>Öffne diese Seite in Safari. Tippe auf „Teilen“, dann auf „Zum Home-Bildschirm“. ASCEND öffnet sich danach mit deinem A-Icon als eigene App.</p><p class="help">Falls du noch das alte Icon siehst: Entferne nur die Verknüpfung vom Home-Bildschirm und füge sie erneut hinzu. Lösche keine Browserdaten. Safari und die Home-Bildschirm-App können getrennte Datenspeicher verwenden; über Export und Import übernimmst du deinen Plan.</p><div class="app-info-footer"><img src="assets/ascend-a-64-v2.png" alt="" width="44" height="44"><span>ASCEND · Version 8<br><small>Nur auf diesem Gerät gespeichert</small></span></div></section><section class="settings-card"><h2>Routinen verwalten</h2><p>Passe Schritte und Wochentage an deinen Alltag an.</p><div class="settings-links">${btn('Skincare','navigate','drop','quiet','data-view="skincare"')}${btn('Haare','navigate','waves','quiet','data-view="haare"')}${btn('Eigene Routinen','navigate','grid','quiet','data-view="eigene"')}</div></section><section class="settings-card"><h2>Neu beginnen</h2><p>Setzt alle Routinen und Produkte auf deinen ursprünglichen Plan zurück und löscht den Verlauf.</p>${btn('Alle Daten zurücksetzen','reset','', 'quiet')}</section></div>`}
function navigate(to){todayCategory=null;if(dialog.open)closeDialog();view=validView(to);if(view==='woche')selectedDate=today;menuOpen=false;location.hash=view;render();window.scrollTo({top:0,behavior:'instant'})}
const dialog=document.getElementById('editor');
function showMenu(){
 showDialog(dialogFrame('Dein ASCEND',`<nav class="more-navigation" aria-label="Alle Bereiche">${[...NAV,['verlauf','Verlauf','history'],['einstellungen','Meine Einstellungen','settings']].map(n=>navButton(...n)).join('')}</nav><p class="local-note">${icon('lock')}Nur auf diesem Gerät gespeichert</p>`,btn('Schließen','close','','quiet')));
 dialog.classList.add('navigation-dialog');
}
function showDialog(html){dialog.classList.remove('navigation-dialog');returnFocus=document.activeElement;dialog.innerHTML=html;if(!dialog.open)dialog.showModal()}
function closeDialog(){dialog.close();dialog.classList.remove('navigation-dialog');draft=null;productDraft=null;returnFocus?.focus?.()}
function dialogFrame(title,body,footer,formId=''){return `${formId?`<form id="${formId}">`:''}<div class="dialog-head"><h2 id="dialog-title">${esc(title)}</h2>${iconBtn('Schließen','close','close')}</div><div class="dialog-body">${body}</div><div class="dialog-footer">${footer}</div>${formId?'</form>':''}`}
function openRoutine(id='',category='Eigene Routine'){draft=id?structuredClone(state.routines.find(r=>r.id===id)):{id:uid(),name:'',category,time:'Morgen',days:[weekday(today)],tasks:[{id:uid(),name:'',productId:''}]};showDialog(dialogFrame(id?'Routine bearbeiten':'Neue Routine',`<label class="field"><span>Name</span><input name="name" required maxlength="100" value="${esc(draft.name)}" placeholder="Zum Beispiel: Meine Morgenroutine"></label><div class="form-grid"><label class="field"><span>Kategorie</span><select name="category">${state.categories.map(c=>`<option ${draft.category===c?'selected':''}>${esc(c)}</option>`).join('')}<option value="__new__">+ Eigene Kategorie</option></select></label><label class="field"><span>Zeit</span><select name="time"><option ${draft.time==='Morgen'?'selected':''}>Morgen</option><option ${draft.time==='Abend'?'selected':''}>Abend</option></select></label></div><label class="field" id="new-category-field" hidden><span>Neue Kategorie</span><input name="newCategory" maxlength="60" placeholder="Zum Beispiel: Supplements"></label><span class="field-label">Wochentage</span><div class="days-picker">${SHORT.map((d,i)=>`<label><input type="checkbox" name="days" value="${i}" ${draft.days.includes(i)?'checked':''}><span>${d}</span></label>`).join('')}</div><span class="field-label">Aufgaben in Reihenfolge</span><div id="task-editor"></div>${btn('Aufgabe hinzufügen','add-task','plus','quiet')}<p class="help">Verändere die Reihenfolge mit den Pfeilen. Eine Produktzuordnung ist optional.</p><p class="form-error" id="form-error" hidden></p>`,`${btn('Abbrechen','close','','quiet')}<button class="button primary" type="submit">Routine speichern</button>`,'routine-form'));renderTaskEditor()}
function renderTaskEditor(){document.getElementById('task-editor').innerHTML=draft.tasks.map((t,i)=>`<div class="task-edit"><div class="task-edit-top"><span>${i+1}.</span><input aria-label="Aufgabe ${i+1}" data-task-name="${i}" value="${esc(t.name)}" placeholder="Aufgabe eingeben" maxlength="180" required></div><label class="field task-detail-field"><span>Hinweise & Wiederholungen</span><textarea data-task-details="${i}" maxlength="2000" rows="3" aria-label="Hinweise für Aufgabe ${i+1}">${esc(t.details||'')}</textarea></label><div class="task-edit-bottom"><select data-task-product="${i}" aria-label="Produkt für Aufgabe ${i+1}"><option value="">Kein Produkt zugeordnet</option>${state.products.map(p=>`<option value="${esc(p.id)}" ${p.id===t.productId?'selected':''}>${esc(p.name)}</option>`).join('')}</select>${iconBtn('Aufgabe nach oben','move-up','up',`data-index="${i}" ${i===0?'disabled':''}`)}${iconBtn('Aufgabe nach unten','move-down','down',`data-index="${i}" ${i===draft.tasks.length-1?'disabled':''}`)}${iconBtn('Aufgabe löschen','remove-task','trash',`data-index="${i}"`)}</div></div>`).join('')}
function showError(message){const el=document.getElementById('form-error');el.textContent=message;el.hidden=false}
function saveRoutine(form){const data=new FormData(form);const category=data.get('category')==='__new__'?String(data.get('newCategory')).trim():String(data.get('category'));const days=data.getAll('days').map(Number);const name=String(data.get('name')).trim();if(!name||!category||!days.length||!draft.tasks.length||draft.tasks.some(t=>!t.name.trim())){showError('Bitte Name, Kategorie, mindestens einen Tag und eine Aufgabe ausfüllen.');return}draft.name=name;draft.category=category;draft.time=String(data.get('time'));draft.days=days;draft.tasks=draft.tasks.map(t=>({...t,name:t.name.trim()}));if(!state.categories.includes(category))state.categories.push(category);const idx=state.routines.findIndex(r=>r.id===draft.id);if(idx<0)state.routines.push(draft);else state.routines[idx]=draft;syncSchedules();closeDialog();render();toast('Routine gespeichert.')}
function openProduct(id=''){productDraft=id?structuredClone(state.products.find(p=>p.id===id)):{id:uid(),name:'',category:''};const p=productDraft;showDialog(dialogFrame(id?'Produkt bearbeiten':'Neues Produkt',`<label class="field"><span>Produktname</span><input name="name" required maxlength="180" value="${esc(p.name)}" placeholder="Name des Produkts"></label><label class="field"><span>Produktkategorie</span><input name="category" required maxlength="60" value="${esc(p.category)}" placeholder="Zum Beispiel: Serum" list="product-categories"><datalist id="product-categories">${[...new Set(state.products.map(p=>p.category))].map(c=>`<option value="${esc(c)}">`).join('')}</datalist></label><span class="field-label">Routinen zuordnen</span><p class="help">Neue Zuordnungen ergänzen das Produkt als letzten Schritt. Beim Entfernen einer Zuordnung bleibt die Aufgabe erhalten.</p>${state.routines.length?state.routines.map(r=>`<label class="switch-row" style="margin:12px 0"><input type="checkbox" name="routines" value="${esc(r.id)}" ${r.tasks.some(t=>t.productId===p.id)?'checked':''}>${esc(r.name)}</label>`).join(''):'<p class="help">Lege zuerst eine Routine an.</p>'}<p class="form-error" id="form-error" hidden></p>`,`${id?btn('Löschen','delete-product','trash','quiet',`data-id="${id}"`):''}${btn('Abbrechen','close','','quiet')}<button class="button primary" type="submit">Produkt speichern</button>`,'product-form'))}
function saveProduct(form){const data=new FormData(form),name=String(data.get('name')).trim(),category=String(data.get('category')).trim();if(!name||!category){showError('Bitte Produktname und Kategorie ausfüllen.');return}const old=state.products.find(p=>p.id===productDraft.id);const selected=data.getAll('routines');productDraft.name=name;productDraft.category=category;state.routines.forEach(r=>{const linked=r.tasks.filter(t=>t.productId===productDraft.id);if(selected.includes(r.id)){if(!linked.length)r.tasks.push({id:uid(),name,productId:productDraft.id});else linked.forEach(t=>{if(t.name===old?.name)t.name=name})}else linked.forEach(t=>t.productId='')});if(old)state.products[state.products.indexOf(old)]=productDraft;else state.products.push(productDraft);syncSchedules();closeDialog();render();toast('Produkt gespeichert.')}
let confirmCallback=null;
function confirmAction(title,message,callback,label='Löschen'){confirmCallback=callback;showDialog(dialogFrame(title,`<p class="confirm-copy">${esc(message)}</p>`,`${btn('Abbrechen','close','','quiet')}${btn(label,'confirm','','primary')}`))}
function openHistory(date){const tasks=dateTasks(date),s=stats(tasks);showDialog(dialogFrame(`${DAYS[weekday(date)]}, ${formatDate(date,{day:'numeric',month:'long'})}`,`<p class="help">${s.done} von ${s.total} Aufgaben erledigt · ${s.percent} %</p>${['Morgen','Abend'].map(time=>`<h3 class="detail-heading">${time}</h3>${tasks.filter(t=>t.time===time).map(t=>`<div class="history-task ${t.done?'done':''}"><span class="check">${t.done?icon('check'):''}</span><div>${esc(t.name)}<div class="help" style="margin:0">${esc(t.category)}</div></div></div>`).join('')||'<p class="help">Keine Aufgaben geplant.</p>'}`).join('')}`,`${btn('Schließen','close','','quiet')}${btn('Tag öffnen','open-history-day','calendar','primary',`data-date="${date}"`)}`))}
function openCategory(old=''){showDialog(dialogFrame(old?'Kategorie umbenennen':'Neue Kategorie',`<label class="field"><span>Name der Kategorie</span><input name="name" value="${esc(old)}" required maxlength="60" placeholder="Zum Beispiel: Schlaf"></label><input type="hidden" name="old" value="${esc(old)}"><p class="form-error" id="form-error" hidden></p>`,`${btn('Abbrechen','close','','quiet')}<button class="button primary" type="submit">Speichern</button>`,'category-form'))}
function exportData(){const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`ascend-sicherung-${today}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Deine Sicherung wurde erstellt.')}
function validateState(s){const fail=()=>{throw new Error('Ungültige Sicherung')};const str=v=>typeof v==='string'&&v.length<=500;const arr=v=>Array.isArray(v)&&v.length<=10000;const optionalText=(v,n)=>v===undefined||(typeof v==='string'&&v.length<=n);if(!s||s.version!==1||!arr(s.categories)||!s.categories.every(str)||!['Skincare','Haare','Eigene Routine'].every(c=>s.categories.includes(c))||!arr(s.products)||!arr(s.routines)||!s.history||typeof s.history!=='object'||Array.isArray(s.history)||!s.settings||typeof s.settings.compact!=='boolean')fail();if(!validHabitState(s))fail();s.products.forEach(p=>{if(!p||!str(p.id)||!str(p.name)||!str(p.category))fail()});s.routines.forEach(r=>{if(!r||!str(r.id)||!str(r.name)||!s.categories.includes(r.category)||!['Morgen','Abend'].includes(r.time)||!arr(r.days)||!r.days.every(d=>Number.isInteger(d)&&d>=0&&d<7)||!arr(r.tasks)||!optionalText(r.notes,10000)||!optionalText(r.videoUrl,2048))fail();r.tasks.forEach(t=>{if(!t||!str(t.id)||!str(t.name)||!str(t.productId)||!optionalText(t.details,2000))fail()})});Object.entries(s.history).forEach(([date,row])=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(parseDate(date).getTime())||!row||!arr(row.tasks))fail();row.tasks.forEach(t=>{if(!t||!['key','taskId','routineId','name','category','time','routineName','productId'].every(k=>str(t[k]))||!['Morgen','Abend'].includes(t.time)||typeof t.done!=='boolean'||!Number.isInteger(t.step)||!optionalText(t.details,2000))fail()})});return true}
async function importFile(file){if(!file)return;try{if(file.size>10*1024*1024)throw new Error();const incoming=JSON.parse(await file.text());validateState(incoming);confirmAction('Sicherung importieren?',`Diese Sicherung enthält ${incoming.routines.length} Routinen, ${incoming.products.length} Produkte und ${Object.keys(incoming.history).length} gespeicherte Tage. Sie ersetzt deine aktuellen Daten.`,()=>{state=applyUpdates(incoming);syncSchedules();render();toast('Sicherung importiert.')},'Sicherung übernehmen')}catch(e){toast('Diese Datei ist keine gültige ASCEND-Sicherung.')}finally{const input=document.getElementById('import-file');if(input)input.value=''}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b||b.disabled)return;const a=b.dataset.action,id=b.dataset.id,index=Number(b.dataset.index);switch(a){case'today-category':todayCategory=b.dataset.category||null;render();window.scrollTo(0,0);break;case'section-toggle':{mobileSection=mobileSection===b.dataset.section?null:b.dataset.section;render();const target=[...document.querySelectorAll('.mobile-section-toggle')].find(el=>el.dataset.section===b.dataset.section);target?.focus({preventScroll:true});if(mobileSection)target?.scrollIntoView({block:'nearest'});break;}case'navigate':navigate(b.dataset.view);break;case'menu':showMenu();break;case'toggle':toggleTask(b.dataset.date,b.dataset.key);break;case'week-prev':selectedDate=addDays(selectedDate,-7);render();break;case'week-next':selectedDate=addDays(selectedDate,7);render();break;case'week-today':selectedDate=today;render();break;case'day':selectedDate=b.dataset.date;render();break;case'add-routine':openRoutine('',b.dataset.category);break;case'edit-routine':openRoutine(id);break;case'delete-routine':{const r=state.routines.find(r=>r.id===id);confirmAction('Routine löschen?',`„${r.name}“ wird aus deinem Plan entfernt. Dein bisheriger Verlauf bleibt erhalten.`,()=>{state.routines=state.routines.filter(r=>r.id!==id);syncSchedules();render();toast('Routine gelöscht.')});break}case'evening-calendar':downloadEveningCalendar();break;
 case'habit-adjust':adjustHabit(id,Number(b.dataset.delta));break;
 case'habit-add':openHabit();break;
 case'habit-edit':openHabit(id);break;
 case'habit-delete':{
  const habit=state.monthlyHabits.find(h=>h.id===id);
  if(habit)confirmAction('Habit löschen?',`„${habit.name}“ und der zugehörige Fortschritt werden gelöscht.`,()=>{
   state.monthlyHabits=state.monthlyHabits.filter(h=>h.id!==id);
   persist();render();
  });
  break;
 }case'add-task':draft.tasks.push({id:uid(),name:'',productId:''});renderTaskEditor();document.querySelector(`[data-task-name="${draft.tasks.length-1}"]`)?.focus();break;case'remove-task':draft.tasks.splice(index,1);renderTaskEditor();break;case'move-up':case'move-down':{const to=index+(a==='move-up'?-1:1);if(to>=0&&to<draft.tasks.length)[draft.tasks[to],draft.tasks[index]]=[draft.tasks[index],draft.tasks[to]];renderTaskEditor();break}case'add-product':openProduct();break;case'edit-product':openProduct(id);break;case'delete-product':confirmAction('Produkt löschen?','Das Produkt wird gelöscht. Zugehörige Aufgaben bleiben in deinen Routinen erhalten.',()=>{state.products=state.products.filter(p=>p.id!==id);state.routines.forEach(r=>r.tasks.forEach(t=>{if(t.productId===id)t.productId=''}));syncSchedules();render();toast('Produkt gelöscht.')});break;case'close':closeDialog();break;case'confirm':{const cb=confirmCallback;confirmCallback=null;closeDialog();cb?.();break}case'history-detail':openHistory(b.dataset.date);break;case'open-history-day':closeDialog();view='woche';location.hash='woche';selectedDate=b.dataset.date;render();break;case'add-category':openCategory();break;case'rename-category':openCategory(b.dataset.category);break;case'delete-category':{const c=b.dataset.category;confirmAction('Kategorie löschen?',`Routinen in „${c}“ werden der Kategorie „Eigene Routine“ zugeordnet.`,()=>{state.categories=state.categories.filter(x=>x!==c);state.routines.forEach(r=>{if(r.category===c)r.category='Eigene Routine'});syncSchedules();render();toast('Kategorie gelöscht.')});break}case'export':exportData();break;case'import':document.getElementById('import-file').click();break;case'reset':confirmAction('Alle Daten zurücksetzen?','Dein Verlauf, eigene Routinen und Produkte werden gelöscht. Der ursprüngliche Pflegeplan wird wiederhergestellt. Exportiere vorher eine Sicherung, wenn du deine Daten behalten möchtest.',()=>{state=initialState();syncDate(today);persist();render();toast('Ursprünglicher Plan wiederhergestellt.')},'Zurücksetzen');break}});
document.addEventListener('input',e=>{if(e.target.matches('[data-looks-field]'))updateLooksField(e.target.dataset.routineId,e.target.dataset.looksField,e.target.value);if(e.target.matches('[data-task-details]'))draft.tasks[Number(e.target.dataset.taskDetails)].details=e.target.value;if(e.target.matches('[data-task-name]'))draft.tasks[Number(e.target.dataset.taskName)].name=e.target.value});
document.addEventListener('change',e=>{const t=e.target;if(t.matches('[data-task-product]')){const task=draft.tasks[Number(t.dataset.taskProduct)],old=state.products.find(p=>p.id===task.productId),p=state.products.find(p=>p.id===t.value);if(p&&(!task.name.trim()||task.name===old?.name))task.name=p.name;task.productId=t.value;renderTaskEditor()}if(t.name==='category'&&draft){const el=document.getElementById('new-category-field');el.hidden=t.value!=='__new__';el.querySelector('input').required=t.value==='__new__'}if(t.id==='compact'){state.settings.compact=t.checked;persist();render()}if(t.id==='import-file')importFile(t.files[0])});
document.addEventListener('submit',e=>{if(e.target.id==='evening-form'){e.preventDefault();saveEvening(e.target)}
 if(e.target.id==='habit-form'){e.preventDefault();saveHabit(e.target)}
 if(e.target.id==='routine-form'){e.preventDefault();saveRoutine(e.target)}if(e.target.id==='product-form'){e.preventDefault();saveProduct(e.target)}if(e.target.id==='category-form'){e.preventDefault();const d=new FormData(e.target),name=String(d.get('name')).trim(),old=String(d.get('old'));if(!name||state.categories.some(c=>c.toLowerCase()===name.toLowerCase()&&c!==old)){showError('Bitte gib einen neuen, eindeutigen Namen ein.');return}if(old){state.categories=state.categories.map(c=>c===old?name:c);state.routines.forEach(r=>{if(r.category===old)r.category=name})}else state.categories.push(name);syncSchedules();closeDialog();render();toast('Kategorie gespeichert.')}});
dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)closeDialog()}});
dialog.addEventListener('cancel',()=>{draft=null;productDraft=null});
window.addEventListener('hashchange',()=>{const next=validView(location.hash.slice(1));if(view!==next){view=next;menuOpen=false;render()}});
function checkDay(){const next=localDate();if(next!==today){today=next;selectedDate=next;syncDate(today);persist();render()}}
setInterval(checkDay,30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkDay()});window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){try{const next=JSON.parse(e.newValue);validateState(next);const needsUpdate=next.skincarePlan!==SKINCARE_PLAN||next.looksPlan!==LOOKS_PLAN||next.morningPlan!==MORNING_PLAN||!next.evening||!next.monthlyHabits;state=applyUpdates(next);if(needsUpdate)persist();render()}catch{toast('Die Daten aus einem anderen Fenster konnten nicht geladen werden.')}}});
render();
if(document.modelContext?.registerTool){const lifecycle=new AbortController();const register=tool=>{try{Promise.resolve(document.modelContext.registerTool(tool,{signal:lifecycle.signal})).catch(()=>{})}catch{}};register({name:'read_today_routines',title:'Heutige Routinen lesen',description:'Liest die heutigen Aufgaben und ihren Erledigungsstatus.',inputSchema:{type:'object',properties:{},additionalProperties:false},annotations:{readOnlyHint:true},execute(){return {date:today,tasks:dateTasks(today),progress:stats(dateTasks(today))}}});register({name:'set_tasks_completed',title:'Aufgaben abhaken',description:'Setzt den Erledigungsstatus ausgewählter Aufgaben des heutigen Tages.',inputSchema:{type:'object',properties:{keys:{type:'array',items:{type:'string'},minItems:1},completed:{type:'boolean'}},required:['keys','completed'],additionalProperties:false},annotations:{readOnlyHint:false},execute(input){if(!input||!Array.isArray(input.keys)||!input.keys.length||typeof input.completed!=='boolean')throw new Error('Ungültige Eingabe.');const row=syncDate(today);if(input.keys.some(k=>typeof k!=='string'||!row.tasks.some(t=>t.key===k)))throw new Error('Aufgabe nicht gefunden.');row.tasks.forEach(t=>{if(input.keys.includes(t.key))t.done=input.completed});const saved=persist();render();return {saved,progress:stats(row.tasks)}}});window.addEventListener('pagehide',()=>lifecycle.abort(),{once:true})}

if('serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw-v2.js').catch(()=>{});});}
