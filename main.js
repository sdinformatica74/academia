'use strict';
const $ = s => document.querySelector(s);
const app = $('#app'), key = 'sd.meutreino.v1';
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2);
const blank = () => ({id:id(),name:'',number:'',load:'',unit:'kg na máquina',sets:3,reps:12,rest:60,note:'',photo:'',included:true});
const units = ['kg na máquina','kg de cada lado','kg por halter','kg no total','peso corporal','nível do aparelho'];
const examplePhoto='data:image/jpeg;base64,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';
const legs=['Agachamento smith','Levantamento terra máquina','Leg press','Cadeira flexora','Cadeira extensora','Panturrilha leg horizontal','Esteira inclinação'];
const plans=['Costas / bíceps','Inferiores · Ficha 1','Inferiores · Ficha 2','Peito/ombro/tríceps'].map((name,i)=>({
 id:'hipertrofia-'+i,name,expected:[6,7,7,9][i],items:i===1?legs.map((name,j)=>({...blank(),name,sets:j===5?3:null,reps:j===5?12:null,rest:null,photo:'',number:j===5?'25, 26':''})):[]
}));
let db={plan:plans[1],plans,live:null,history:[],upnext:0},page='home',timer,editing=null;
const preview=document.documentElement.hasAttribute('data-preview');
function setupInstall(){
  const panel=document.getElementById('installation');
  const button=document.getElementById('installApp');
  const help=document.getElementById('installHelp');
  const standalone=window.matchMedia('(display-mode: standalone)');
  if(standalone.matches || navigator.standalone)return;

  let request=null;
  if(preview || !window.isSecureContext || !/^https?:$/.test(location.protocol)){
    panel.hidden=false;
    button.textContent='Como instalar no Android';
    help.textContent='Abra o endereço publicado do Meu Treino no Chrome. A prévia HTML e o ZIP servem para visualizar e publicar o app. No site, abra ⋮ → Instalar e criar atalho → Instalar.';
  }else{
    panel.hidden=!/Android/i.test(navigator.userAgent);
    window.addEventListener('beforeinstallprompt',event=>{
      event.preventDefault();
      request=event;
      button.textContent='Instalar Meu Treino';
      help.hidden=true;
      panel.hidden=false;
    });
    window.addEventListener('appinstalled',()=>{
      request=null;
      panel.hidden=true;
    });
  }
  button.onclick=async()=>{
    if(!request){
      help.hidden=!help.hidden;
      return;
    }
    const prompt=request;
    request=null;
    button.disabled=true;
    try{
      await prompt.prompt();
      const choice=await prompt.userChoice;
      if(choice.outcome==='accepted')panel.hidden=true;
    }catch{
      help.hidden=false;
    }finally{
      button.disabled=false;
      if(!request)button.textContent='Como instalar no Android';
    }
  };
}
setupInstall();

const storageKey=preview?key+'.preview.claro':key;
try{
 const raw=localStorage.getItem(storageKey);
 if(raw){const old=JSON.parse(raw);if(old.plans)Object.assign(db,old);else{old.plan.id=id();Object.assign(db,old,{plans:[...plans,old.plan]});if(db.live)db.live.planId=old.plan.id}}
}catch{if(!preview){app.textContent='Não foi possível abrir os dados locais.';throw Error('Falha no armazenamento')}}
const upperOptions={
 'hipertrofia-0':['Puxada frontal','Remada baixa','Remada unilateral','Pulldown','Remada articulada'],
 'hipertrofia-3':['Supino máquina','Supino inclinado','Crucifixo máquina','Desenvolvimento','Elevação lateral','Elevação frontal','Tríceps corda','Tríceps polia','Tríceps unilateral']
};
const removedCurls = new Set(['roscaalternada','roscadireta','roscamartelo']);
for(const plan of db.plans){
 if (!db.updatedUpperExercises) {
   plan.items = plan.items.filter(item => !removedCurls.has(machineKey(item.name)));
   if(plan.id==='hipertrofia-0')plan.expected=6;
 }
 if(!plan.group)plan.group=upperOptions[plan.id]||/costas|bíceps|peito|ombro|tríceps|superior/i.test(plan.name)?'Superiores':'Inferiores';
 if(!db.groupsAdded && upperOptions[plan.id] && !plan.items.length){
  plan.examples=true;
  plan.items=upperOptions[plan.id].map((name,i)=>({...blank(),id:plan.id+'-opcao-'+i,name,sets:null,reps:null,rest:null}));
 }
}
db.updatedUpperExercises=true;
db.groupsAdded=true;
db.plan=db.plans.find(p=>p.id===db.plan.id)||db.plan;
function normalizeTitles(data){
  for(const record of [...data.plans,...data.history]){
    if(record.personal)continue;
    const key=record.planId||record.id;
    if(record.name==='Inferiores'){
      if(key==='hipertrofia-1')record.name='Inferiores · Ficha 1';
      if(key==='hipertrofia-2')record.name='Inferiores · Ficha 2';
    }
    if(record.name==='Peito/ombro/tríceps (cópia)')record.name='Peito/ombro/tríceps';
  }
}
normalizeTitles(db);
let openGroup='';
function save(next){
 const index=next.plans.findIndex(p=>p.id===next.plan.id);
 if(index>=0)next.plans[index]=next.plan;
 normalizeTitles(next);
 next.upnext=nextAvailable(next,next.upnext);
 try{localStorage.setItem(storageKey,JSON.stringify(next))}
 catch{if(!preview){alert('Não foi possível salvar. Confira o espaço disponível neste aparelho.');return false}}
 db=next;return true;
}
const copy = x => JSON.parse(JSON.stringify(x));
function change(fn){const next=copy(db);fn(next);if(save(next)){render();return true}return false}
function tell(s){$('#status').textContent=s}
function go(v){if(v!=='history')historyUndo.length=0;if(v==='home')openGroup='';page=v;editing=null;tell('');render();window.scrollTo(0,0)}
document.querySelector('nav').onclick=e=>{if(e.target.dataset.view)go(e.target.dataset.view)};
const weight=(value,unit)=>unit==='peso corporal'?unit:value===''?'Carga não informada':value+' '+unit;
const target=x=>(x.sets??'—')+' séries · '+(x.reps??'—')+' repetições · '+weight(x.load,x.unit);
const upperOnly = new Set([
  'desenvolvimento', 'elevacaolateral', 'elevacaofrontal',
  'tricepscorda', 'tricepsnacorda', 'tricepspolia', 'tricepsnapolia', 'tricepsunilateral'
]);

function allowedExercise(plan, item) {
  const lower = plan.group === 'Inferiores' ||
    (!plan.group && /\binferiores\b/i.test(plan.name) && !/\bsuperiores\b/i.test(plan.name));
  return !lower || !upperOnly.has(machineKey(item.name));
}

function includedExercises(plan) {
  return plan.items.filter(item => item.included && allowedExercise(plan, item));
}


const field=(label,name,value,type='text',attrs='')=>'<label>'+label+'<input name="'+name+'" type="'+type+'" value="'+esc(value)+'" '+attrs+'></label>';
const btn=(label,act,cls='')=>'<button class="'+cls+'" data-act="'+act+'">'+label+'</button>';
const date=t=>new Date(t).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'});
function thumb(x,i){
 return machineImage(x)||'<span class="num">'+String(i+1).padStart(2,'0')+'</span>';
}
function fichaSelector(){
 return '<label>Ficha de treino<select id="ficha">'+db.plans.map((p,i)=>'<option value="'+i+'" '+(p.id===db.plan.id?'selected':'')+'>'+esc(p.name)+' · '+(p.items.length?includedExercises(p).length:p.expected||0)+' exercícios'+(db.upnext===i?' · Próximo':'')+'</option>').join('')+'</select></label>';
}
function nextAvailable(state,start){
  for(let offset=0;offset<state.plans.length;offset++){
    const i=(start+offset)%state.plans.length;
    if(includedExercises(state.plans[i]).length)return i;
  }
  return 0;
}
db.upnext=nextAvailable(db,db.upnext);

function nextLabel(){
  const upcoming=db.plans[db.upnext];
  if(!upcoming||!includedExercises(upcoming).length)return '';
  return '<div class="next-label"><strong>Próximo</strong> '+esc(upcoming.name)+'</div>';
}

function groupCard(group){
 const expanded=openGroup===group;
 const members=db.plans.filter(p=>p.group===group);
 return '<section class="card group"><button class="group-toggle" data-act="group" data-group="'+group+'" aria-expanded="'+expanded+'">'+group+'<span aria-hidden="true">'+(expanded?'−':'+')+'</span></button>'+(expanded?members.map(planCard).join(''):'')+'</section>';
}
function localDay(time) {
  const date = new Date(time);
  return [date.getFullYear(),date.getMonth()+1,date.getDate()].join('-');
}

function dayEntry(state,plan,time) {
  return state.history.find(h=>h.individual && h.planId===plan.id && localDay(h.start)===localDay(time));
}

function previousSets(entry,item) {
  if(!entry)return [];
  return entry.logs.filter(log=>entry.items[log.index].id===item.id);
}

// A sessão da versão anterior pode conter séries já confirmadas.
if(db.live && !db.live.personal) {
  const old=db.live;
  if(old.logs.length) {
    const count=Math.max(...old.logs.map(log=>log.index))+1;
    db.history.unshift({...old,individual:true,items:old.items.slice(0,count),end:old.start});
  }
  db.live=null;
}

function exerciseCard(plan,item,index) {
  const planIndex=db.plans.indexOf(plan);
  const today=dayEntry(db,plan,Date.now());
  const sets=previousSets(today,item);
  const prior=db.history.find(h=>h!==today && previousSets(h,item).length);
  const last=previousSets(prior,item);
  const summary=sets.length
    ? '✓ Hoje · '+sets.length+' série(s) · '+sets.map(s=>s.reps).join(' / ')+' rep.'
    : 'Registrar séries, repetições e carga';
  return `<article class="option individual" data-plan="${planIndex}" data-item="${esc(item.id)}">
    <div class="exercise">
      ${thumb(item,index)}
      <button type="button" data-act="exercise" aria-expanded="false" class="exercise-name">
        <strong>${esc(item.name)}</strong>
        ${machineTranslation(item.name)}
        ${item.number?'<small>Aparelho '+esc(item.number)+'</small>':''}
        <small class="result">${esc(summary)}</small>
      </button>
    </div>
    <form hidden class="single-entry">
      ${item.sets||item.reps||item.load?'<p>Ficha · '+esc(target(item))+'</p>':''}
      ${item.rest?'<p>Intervalo · '+item.rest+' s</p>':''}
      ${item.note?'<p>'+esc(item.note)+'</p>':''}
      ${item.similar?'<p>Exercícios similares · '+esc(item.similar)+'</p>':''}
      ${last.length?'<small>Último treino · '+esc(last.map(l=>l.reps+' rep. · '+weight(l.load,l.unit)).join(' / '))+'</small>':''}
      ${field('Séries','sets',sets.length||item.sets||1,'number','required min="1" max="50" inputmode="numeric"')}
      <div class="set-fields"></div>
      <div class="actions">
        <button class="primary" type="submit">${sets.length?'Atualizar exercício':'Salvar exercício'}</button>
        ${item.rest?'<button type="button" data-act="restOne">Descansar '+item.rest+' s</button>':''}
      </div>
      <div role="status" class="rest-one"></div>
    </form>
  </article>`;
}

function planCard(plan,j) {
  const items=includedExercises(plan);
  const title=plan.name;
  return `<details class="group-plan" ${j===0||plan.id==='hipertrofia-3'?'open':''}>
    <summary>${esc(title)} · ${items.length} exercícios</summary>
    ${plan.examples?'<p class="muted">Exercícios de exemplo para o professor ajustar.</p>':''}
    ${items.map((item,i)=>exerciseCard(plan,item,i)).join('')||'<p>O professor ainda vai cadastrar os aparelhos desta ficha.</p>'}
  </details>`;
}

function cardData(card) {
  const plan=db.plans[Number(card.dataset.plan)];
  return {plan,item:plan.items.find(x=>x.id===card.dataset.item)};
}

function showSetFields(form,item,logs) {
  const area=form.querySelector('.set-fields');
  const count=Number(form.elements.sets.value);
  if(!Number.isInteger(count)||count<1||count>Math.max(50,logs.length))return;
  while(area.children.length>count)area.lastElementChild.remove();
  while(area.children.length<count){
    const n=area.children.length;
    const values=logs[n]||item;
    const row=document.createElement('fieldset');
    row.innerHTML=`<legend>Série ${n+1}</legend><div class="grid">
      ${field('Repetições','rep'+n,values.reps,'number','required min="0" max="999" inputmode="numeric"')}
      ${item.unit==='peso corporal'?'<p>Peso corporal</p>':field('Carga · '+esc(item.unit),'load'+n,values.load,'number','min="0" max="9999" step="any" inputmode="decimal"')}
    </div>`;
    area.appendChild(row);
  }
}

function storeExercise(plan,item,rows,time=Date.now()) {
  const next=copy(db);
  let entry=dayEntry(next,plan,time);
  if(entry)next.history.splice(next.history.indexOf(entry),1);
  else entry={individual:true,start:time,planId:plan.id,name:plan.name,items:[],logs:[]};
  let index=entry.items.findIndex(x=>x.id===item.id);
  if(index<0)index=entry.items.push(copy(item))-1;
  entry.logs=entry.logs.filter(log=>log.index!==index);
  for(const row of rows)entry.logs.push({...row,index,unit:item.unit});
  entry.end=time;
  next.history.unshift(entry);
  if(!entry.completed && includedExercises(plan).every(x=>previousSets(entry,x).length)){
    entry.completed=true;
    next.upnext=(db.plans.indexOf(plan)+1)%db.plans.length;
  }
  return save(next);
}

function toggleExercise(button) {
  const card=button.closest('.individual');
  const form=card.querySelector('form');
  const {plan,item}=cardData(card);
  form.hidden=!form.hidden;
  button.setAttribute('aria-expanded',String(!form.hidden));
  if(form.hidden)return;
  const logs=previousSets(dayEntry(db,plan,Date.now()),item);
  showSetFields(form,item,logs);
  form.elements.sets.oninput=()=>showSetFields(form,item,logs);
  form.oninput=e=>{
    const key=e.target.name;
    if(key!=='rep0' && key!=='load0')return;
    if(logs.length)return;
    const prefix=key.slice(0,-1);
    for(let i=1;i<form.querySelector('.set-fields').children.length;i++){
      const target=form.elements[prefix+i];
      if(target.value==='' || target.value===target.dataset.copied){
        target.value=e.target.value;
        target.dataset.copied=target.value;
      }
    }
  };
  form.onsubmit=e=>{
    e.preventDefault();
    showSetFields(form,item,logs);
    if(!form.reportValidity())return;
    const data=new FormData(form);
    const rows=Array.from({length:Number(data.get('sets'))},(_,i)=>({
      reps:Number(data.get('rep'+i)),load:data.get('load'+i)||''
    }));
    const current=cardData(card);
    if(!storeExercise(current.plan,current.item,rows))return;
    button.querySelector('.result').textContent='✓ Hoje · '+rows.length+' série(s) · '+rows.map(r=>r.reps).join(' / ')+' rep.';
    form.querySelector('[type="submit"]').textContent='Atualizar exercício';
    form.hidden=true;
    button.setAttribute('aria-expanded','false');
    $('#upcoming').innerHTML=nextLabel();
    button.focus({preventScroll:true});
    button.scrollIntoView({block:'nearest'});
  };
}

function restOne(button) {
  const card=button.closest('.individual');
  const output=card.querySelector('.rest-one');
  const until=Date.now()+cardData(card).item.rest*1000;
  clearInterval(timer);
  document.querySelectorAll('.rest-one').forEach(node=>node.textContent='');
  function tick(){
    const seconds=Math.ceil((until-Date.now())/1000);
    output.textContent=seconds>0?'Descanso · '+seconds+' s':'Intervalo concluído';
    if(seconds<=0)clearInterval(timer);
  }
  timer=setInterval(tick,500);
  tick();
}

const machines = [
  'Seated Low Row', 'Lat Pulldown', 'Biceps Curl', 'Seated Leg Curl',
  'Seated Leg Extension', 'Pec Fly / Rear Delt', 'Chest Press',
  'Leg Press 45°', 'Smith Machine', 'Deadlift Machine',
  'Horizontal Leg Press Calf Raise', 'Incline Treadmill',
  'Incline Chest Press', 'One Arm Dumbbell Row', 'Straight Arm Pulldown', 'Iso-Lateral Row',
  'Shoulder Press', 'Lateral Raise', 'Front Raise',
  'Triceps Rope Pushdown', 'Straight Bar Pushdown', 'Single Arm Triceps Pushdown'
];
const machineNames = [
  ['Remada baixa', 'Seated Row', 'Low Row', 'Seated Low Now'],
  ['Puxada frontal', 'Lat Pull Down', 'Lap Pull Down', 'Puxada alta'],
  ['Rosca bíceps na máquina', 'Rosca Scott máquina', 'Bicep Curl'],
  ['Cadeira flexora', 'Flexora sentada'],
  ['Cadeira extensora', 'Leg Extension'],
  ['Crucifixo máquina', 'Pec Fly', 'Rear Delt', 'Pec Fly / Real Delt'],
  ['Supino máquina', 'Cest Press', 'Supino sentado'],
  ['Leg press', 'Leg press 45'],
  ['Agachamento smith', 'Smith machine', 'Agachamento no Smith'],
  ['Levantamento terra máquina', 'Levantamento terra na máquina', 'Terra máquina'],
  ['Panturrilha leg horizontal', 'Panturrilha no leg horizontal', 'Panturrilha no leg press horizontal', 'Leg press horizontal'],
  ['Esteira inclinação', 'Esteira inclinada', 'Esteira com inclinação', 'Esteira'],
  ['Supino inclinado', 'Supino inclinado máquina', 'Supino incinado'],
  ['Remada unilateral', 'Remada unilateral com halter'],
  ['Pulldown', 'Pulldown na polia', 'Pulldown com barra reta'],
  ['Remada articulada', 'Remada articulada máquina'],
  ['Desenvolvimento', 'Desenvolvimento na máquina'],
  ['Elevação lateral', 'Elevação lateral com halteres'],
  ['Elevação frontal', 'Elevação frontal com halteres'],
  ['Tríceps corda', 'Tríceps na corda'],
  ['Tríceps polia', 'Tríceps na polia', 'Tríceps barra reta'],
  ['Tríceps unilateral', 'Tríceps unilateral na polia']
];
function machineKey(name) {
  return name.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
}
const machineIndex = new Map();
machineNames.forEach((names,index)=>{
  for(const name of names) machineIndex.set(machineKey(name),index);
});
machines.forEach((name,index)=>machineIndex.set(machineKey(name),index));

// Associa os nomes das etiquetas da academia aos exercícios já cadastrados.
function machineTranslation(name) {
  const index = machineIndex.get(machineKey(name));
  if(index === undefined || index > 6)return '';
  const alternate = machineKey(name) === machineKey(machines[index])
    ? machineNames[index][0] : machines[index];
  return '<small class="machine-translation">'+esc(alternate)+'</small>';
}

if (!db.catalogSeven) {
  const back = db.plans.find(plan=>plan.id==='hipertrofia-0');
  if(back){
    const curl = back.items.find(item=>machineIndex.get(machineKey(item.name))===2);
    if(curl) curl.included=true;
    else back.items.push({
      ...blank(), id:'hipertrofia-0-biceps-curl', name:machineNames[2][0],
      sets:null, reps:null, rest:null, load:''
    });
    back.expected=includedExercises(back).length;
  }
  db.catalogSeven=true;
}

function machineImage(item) {
  const index=machineIndex.get(machineKey(item.name));
  const photo = item.photo === examplePhoto && index === 10 ? '' : item.photo;
  if(!photo && index===undefined)return '';
  const [start,columns,rows,sheet] =
    index >= 16 ? [16,3,2,' extra-upper-art'] :
    index >= 12 ? [12,2,2,' upper-art'] :
    index >= 9 ? [9,3,1,' lower-art'] :
    [0,3,3,index === 2 ? ' biceps-art' : ''];
  const cell = (index ?? 0) - start;
  const positionX = (cell % columns) * 100 / (columns - 1);
  const positionY = rows === 1 ? 0 : Math.floor(cell / columns) * 100 / (rows - 1);
  const content = photo
    ? '<img src="'+esc(photo)+'" alt="">'
    : `<span class="machine-art${sheet}" style="background-position:${positionX}% ${positionY}%"></span>`;
  return '<button type="button" class="picture" data-act="zoom" data-title="'+esc(item.name)+'" aria-label="Ampliar imagem de '+esc(item.name)+'">'+content+'</button>';
}

function showPicture(button) {
  const panel=$('#photoPanel');
  $('#photoTitle').textContent=button.dataset.title;
  $('#photoFrame').innerHTML=button.innerHTML;
  panel.hidden=false;
  document.body.classList.add('viewing');
  const close=$('#photoClose');
  function dismiss(){
    panel.hidden=true;
    document.body.classList.remove('viewing');
    document.removeEventListener('keydown',onKey);
    button.focus();
  }
  function onKey(event){
    if(event.key==='Escape')dismiss();
    if(event.key==='Tab'){event.preventDefault();close.focus()}
  }
  document.addEventListener('keydown',onKey);
  close.onclick=dismiss;
  panel.onclick=event=>{if(event.target===panel)dismiss()};
  close.focus();
}

function pictureOption(name,i) {
  return `<div class="machine-choice">
    ${machineImage({name})}
    <button type="button" data-act="pick" data-index="${i}">
      ${esc(name)}<small>${esc(machineNames[i][0])}</small>
    </button>
  </div>`;
}
function pickMachine(index) {
  const list=$('#machineList');
  list.value=index;
  $('#customName').value='';
  $('#chosen').innerHTML=machineImage({name:machines[index]})+'<strong>'+esc(machines[index])+'</strong>';
  $('#catalog').open=false;
  $('#catalog summary').textContent='Trocar aparelho';
  $('#addMachine button[type="submit"]').focus();
}
function resetPicture() {
  $('#chosen').innerHTML='';
  $('#catalog summary').textContent='Escolha um aparelho';
}

db.personal ??= [];
let sequence = null;

function homePanel() {
  const live = db.live;
  const saved = db.personal.map((plan, index) => {
    const items = plan.items.filter(item => allowedExercise(plan,item));
    return `
    <article class="option">
      <h3>${esc(plan.name)}</h3>
      <div class="saved-items">${items.map(item => '<div class="paired">'+machineImage(item)+'<span>'+esc(item.name)+'</span></div>').join('')}</div>
      <div class="actions" data-i="${index}">
        ${btn('Editar sequência','editMine')}
        ${btn('Excluir treino','deleteMine','danger')}
        ${live || !items.length ? '' : btn('Iniciar treino','startMine','primary')}
      </div>
    </article>`;
  }).join('');
  return `<section class="hero">
    <h1>Meu treino</h1>
    <div id="upcoming">${nextLabel()}</div>
    ${btn('+ Montar meu treino','createMine','primary')}
  </section>
  ${live ? `<section class="card">
    <small>SESSÃO EM ANDAMENTO</small>
    <h2>${esc(live.name)}</h2>
    <p>Exercício ${live.index+1} de ${live.items.length} · ${esc(live.items[live.index].name)}</p>
    <div class="actions">${btn('Ajustar sequência','editLive')}${btn('Continuar meu treino','start','primary')}${btn('Cancelar treino','cancelWorkout','danger')}</div>
  </section>` : ''}
  ${saved ? '<section class="card"><h2>Meus treinos</h2>'+saved+'</section>' : ''}`;
}

function openSequence(plan, live=false) {
  const draft = plan ? copy(plan) : {id:id(), name:'', items:[]};
  if(!live)draft.items=draft.items.filter(item=>allowedExercise(draft,item));
  let locked=0;
  if(live) {
    locked=draft.index;
    if(draft.logs.some(log=>log.index===draft.index)) locked++;
  }
  sequence={draft,live,locked};
  go('builder');
}

function sequenceRow(item,index) {
  const locked = index < sequence.locked;
  const last = index === sequence.draft.items.length-1;
  const actions = locked ? '<small>Séries já registradas</small>' : `
    <div class="actions">
      ${index>sequence.locked ? btn('↑ Subir','moveUp') : ''}
      ${last ? '' : btn('↓ Descer','moveDown')}
      ${btn('Retirar','removeMine')}
    </div>`;
  return `<article class="option" data-i="${index}">
    <div class="paired">${machineImage(item)}<h3>${index+1}. ${esc(item.name)}</h3></div>
    ${actions}
  </article>`;
}

function builder() {
  const {draft,live}=sequence;
  const lower = legs.map(name=>machineIndex.get(machineKey(name)));
  const upper = machines.map((_,i)=>i).filter(i=>!lower.includes(i));
  const section = (title,ids) => '<h3 class="catalog-heading">'+title+'</h3>'+
    ids.map(i=>pictureOption(machines[i],i)).join('');
  const options = section('Inferiores',lower)+section('Superiores',upper);
  app.innerHTML=`<section class="card">
    <h1>${live?'Ajustar sequência':'Montar meu treino'}</h1>
    ${live ? '<p>As mudanças valem para esta sessão.</p>' : field('Nome do treino','title',draft.name,'text','id="routineName" maxlength="80" placeholder="Ex. Segunda-feira"')}
    <form id="addMachine">
      <input type="hidden" id="machineList" value="">
      <details id="catalog" open>
        <summary>Escolha um aparelho</summary>
        <small>Toque na imagem para ampliar ou no nome para selecionar.</small>
        ${options}
      </details>
      <div id="chosen" class="paired"></div>
      ${field('Ou digite outro exercício','custom','','text','id="customName" placeholder="Nome do exercício" maxlength="80"')}
      <button type="submit">+ Adicionar à sequência</button>
    </form>
    <p id="builderNote" role="status"></p>
  </section>
  <section class="card">
    <h2>Minha sequência</h2>
    <div id="order"></div>
    <div class="actions">
      ${btn(live?'Salvar sequência':'Salvar treino','saveMine','primary')}
      ${live || !db.live ? btn(live?'Salvar e continuar':'Salvar e iniciar','runMine') : ''}
      ${btn('Cancelar','cancelMine')}
    </div>
  </section>`;
  drawOrder();
  const list=$('#machineList'), custom=$('#customName');
  list.onchange=()=>{if(list.value!=='')custom.value=''};
  custom.oninput=()=>{if(custom.value.trim()){list.value='';resetPicture()}};
  $('#addMachine').onsubmit=e=>{
    e.preventDefault();
    const name=custom.value.trim() || machines[list.value];
    if(!name){$('#builderNote').textContent='Escolha um aparelho ou digite um nome.';return}
    draft.items.push({...blank(),name,sets:null,reps:null,rest:null,load:''});
    custom.value='';
    list.value='';
    resetPicture();
    $('#builderNote').textContent=name+' adicionado.';
    drawOrder();
  };
}

function drawOrder(){
  const items=sequence.draft.items;
  $('#order').innerHTML=items.length ? items.map(sequenceRow).join('') : '<p class="muted">Adicione o primeiro exercício acima.</p>';
}

function saveSequence(run) {
  const {draft, live}=sequence;
  const next=copy(db);
  if(!draft.items.length || (live && draft.items.length<=draft.index)){
    tell('Inclua pelo menos um exercício para realizar.');
    return;
  }
  if(live){
    next.live.items=copy(draft.items);
  }else{
    draft.name=$('#routineName').value.trim() || draft.items[0].name;
    draft.items=draft.items.filter(item=>allowedExercise(draft,item));
    if(!draft.items.length){
      drawOrder();
      tell('Inclua um exercício de inferiores.');
      return;
    }
    const index=next.personal.findIndex(p=>p.id===draft.id);
    if(index<0)next.personal.push(copy(draft));
    else next.personal[index]=copy(draft);
    if(run)next.live=personalSession(draft);
  }
  if(save(next)){
    sequence=null;
    go(run?'session':'home');
    if(!run)tell(live?'Sequência atualizada.':'Treino salvo.');
  }
}

function personalSession(plan){
  return {personal:true,planId:plan.id,name:plan.name,items:copy(plan.items.filter(item=>allowedExercise(plan,item))),index:0,logs:[],until:0,start:Date.now()};
}

function moveItem(action,index){
  const {draft,locked}=sequence;
  if(index<locked || !draft.items[index])return;
  if(action==='removeMine')draft.items.splice(index,1);
  else{
    const dest=index+(action==='moveUp'?-1:1);
    if(dest<locked || !draft.items[dest])return;
    const [item]=draft.items.splice(index,1);
    draft.items.splice(dest,0,item);
  }
  drawOrder();
}

function render(){
 clearInterval(timer);
 document.querySelectorAll('nav button').forEach(b=>{if(b.dataset.view===(['session','builder'].includes(page)?'home':page))b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 if(page==='home'){
 app.innerHTML=homePanel()+['Inferiores','Superiores'].map(groupCard).join('');
 }else if(page==='builder')builder();
 else if(page==='teacher') teacher();else if(page==='history') historyView();else session();
}
function session(){
 const s=db.live;if(!s){go('home');return}
 const x=s.items[s.index], done=s.logs.filter(l=>l.index===s.index).length;
 const last=db.history.find(h=>h.logs.some(l=>h.items[l.index].id===x.id));
 const previous=last?last.logs.filter(l=>last.items[l.index].id===x.id).map(l=>l.reps+' rep. · '+weight(l.load,l.unit)).join(' / '):'Primeiro registro neste aparelho.';
 app.innerHTML='<section class="hero"><small>EXERCÍCIO '+(s.index+1)+' DE '+s.items.length+'</small><div class="paired">'+machineImage(x)+'<h1>'+esc(x.name)+'</h1></div><p>Aparelho '+esc(x.number||'sem número')+'</p></section><section class="card">'+(s.personal?'<h2>Meu exercício</h2>':'<h2>Orientação do professor</h2><p>'+esc(target(x))+' · Intervalo: '+(x.rest==null?'—':x.rest+' s')+'</p>')+(x.note?'<p>'+esc(x.note)+'</p>':'')+(x.similar?'<p>Exercícios similares: '+esc(x.similar)+'</p>':'')+'<small>Último treino</small><p>'+esc(previous)+'</p></section><div id="rest"></div><form class="card" id="record"><h2>Série '+(done+1)+(x.sets?' de '+x.sets:'')+'</h2><div class="grid">'+field('Repetições feitas','reps',x.reps,'number','required min="0" max="999"')+(x.unit==='peso corporal'?'':field('Carga · '+esc(x.unit),'load',x.load,'number','min="0" max="9999" step="any"'))+'</div><button class="primary">Concluir série</button> '+(!x.sets?'<button name="finish" value="yes">Registrar série e concluir exercício</button>':'')+'</form>'+btn('Cancelar treino','cancelWorkout','danger');
 function tick(){const remaining=Math.ceil((s.until-Date.now())/1000);$('#rest').innerHTML=remaining>0?'<div class="card row"><strong>Descanso · '+remaining+' s</strong>'+btn('Encerrar descanso','skip')+'</div>':'';if(remaining<=0)clearInterval(timer)}
 tick();if(s.until>Date.now())timer=setInterval(tick,500);
 $('#record').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
 const endExercise=e.submitter?.name==='finish'||done+1===x.sets;
 const finished=endExercise && s.index===s.items.length-1;
 if(finished)page='history';
 if(!change(d=>{const t=d.live;t.logs.push({index:t.index,reps:Number(f.get('reps')),load:f.get('load')||'',unit:x.unit});if(endExercise)t.index++;t.until=Date.now()+1000*x.rest;if(finished){t.end=Date.now();d.history.unshift(t);if(!t.personal)d.upnext=(d.plans.findIndex(p=>p.id===t.planId)+1)%d.plans.length;d.live=null}})){page='session';return}
 if(finished)tell('Treino concluído e salvo no histórico.');window.scrollTo(0,0)};
}
function cancelWorkout(){
  if(!db.live)return;
  const message='Cancelar “'+db.live.name+'”? As séries desta sessão em andamento serão descartadas.';
  if(!confirm(message))return;
  if(save({...db,live:null})){
    go('home');
    tell('Treino cancelado.');
  }
}

function deletePersonal(index){
  const plan=db.personal[index];
  if(!plan)return;
  const active=db.live?.planId===plan.id;
  const message=active?'A sessão atual poderá ser concluída ou cancelada. ':'';
  if(!confirm('Excluir o treino salvo “'+plan.name+'”? '+message+'O histórico será preservado.'))return;
  if(change(next=>next.personal.splice(index,1)))tell('Treino excluído.');
}

function backupData(){
  const {plan,...data}=db;
  return {format:'sd-treino-backup-1',created:Date.now(),selected:plan.id,data};
}

function backupLabel(){
  if(!db.lastBackup)return 'Último backup: sem data registrada';
  return 'Último backup: '+new Date(db.lastBackup).toLocaleDateString('pt-BR',{
    day:'2-digit',month:'2-digit',year:'numeric'
  });
}

function downloadBackup(){
  const snapshot=backupData();
  const link=document.createElement('a');
  try{
    const file=new Blob([JSON.stringify(snapshot)],{type:'application/json'});
    link.href=URL.createObjectURL(file);
    link.download='Meu-Treino-backup-'+localDay(snapshot.created)+'.json';
    document.body.appendChild(link);
    link.click();
  }catch{
    tell('Falha ao iniciar o download. Tente exportar novamente.');
    return;
  }finally{
    link.remove();
    if(link.href)setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }
  if(save({...db,lastBackup:snapshot.created})){
    $('#lastBackup').textContent=backupLabel();
    tell('Download solicitado. Confira o arquivo na pasta de downloads.');
  }
}

function validRecord(entry,live=false){
  const validTime=t=>Number.isSafeInteger(t)&&t>0&&t<=8640000000000000;
  if(!validPlan(entry)||!entry.items.length||!validTime(entry.start)||!Array.isArray(entry.logs))return false;
  if(live){
    if(entry.personal!==true||!Number.isInteger(entry.index)||!entry.items[entry.index]||
       !Number.isFinite(entry.until))return false;
  }else if(!validTime(entry.end)||!entry.logs.length)return false;
  return entry.logs.every(log=>log && Number.isInteger(log.index) && entry.items[log.index] &&
    units.includes(log.unit) && Number.isInteger(log.reps) && log.reps>=0 && log.reps<=999 &&
    typeof log.load==='string' && Number.isFinite(+log.load) && +log.load>=0 && +log.load<=9999);
}

function readBackup(raw){
  const payload=JSON.parse(raw);
  if(payload?.format!=='sd-treino-backup-1')throw Error('Formato inválido');
  const data=payload.data;
  const validList=list=>Array.isArray(list)&&list.every(p=>validPlan(p)&&typeof p.id==='string'&&p.id.length>0)
    && new Set(list.map(p=>p.id)).size===list.length;
  if(!data||!validList(data.plans)||!data.plans.length||!validList(data.personal)||
     !data.plans.every(p=>['Inferiores','Superiores'].includes(p.group))||
     !Array.isArray(data.history)||!data.history.every(h=>validRecord(h))||
     (data.live!==null&&!validRecord(data.live,true))||
     !Number.isInteger(data.upnext)||!data.plans[data.upnext])throw Error('Dados inválidos');
  const plan=data.plans.find(p=>p.id===payload.selected);
  if(!plan)throw Error('Ficha inválida');
  const lastBackup=Number.isSafeInteger(payload.created) && payload.created>0 &&
    payload.created<=8640000000000000 ? payload.created : null;
  return {lastBackup,plan,plans:data.plans,personal:data.personal,history:data.history,live:data.live,
    upnext:data.upnext,updatedUpperExercises:true,groupsAdded:true,catalogSeven:true};
}

async function restoreBackup(event){
  const input=event.target;
  const file=input.files[0];
  if(!file)return;
  input.value='';
  let next;
  try{
    next=readBackup(await file.text());
  }catch{
    tell('Backup inválido. Escolha o arquivo JSON gerado em Histórico → Exportar backup.');
    return;
  }
  if(!input.isConnected)return;
  const description=next.history.length+' registros, '+next.plans.length+' fichas e '+next.personal.length+' treinos próprios.';
  if(!confirm('Restaurar '+description+' Isso substituirá todos os dados locais, inclusive o treino em andamento.'))return;
  if(save(next)){
    sequence=null;
    historyUndo.length=0;
    go('history');
    tell('Backup restaurado.');
  }
}

function historyEntry(entry,record){
  const exercises=entry.items.map((item,index)=>{
    const logs=previousSets(entry,item);
    const sets=logs.map((log,i)=>`<div>Série ${i+1} · ${log.reps} rep. · ${esc(weight(log.load,log.unit))}</div>`).join('');
    return `<section class="log" data-exercise="${index}">
      <div class="paired">${machineImage(item)}<strong>${esc(item.name)}</strong></div>
      ${entry.personal?'':'<small>Previsto · '+esc(target(item))+'</small>'}
      ${sets}
      <div class="actions">
        ${btn('Editar registro','editHistory')}
        ${btn('Excluir exercício','deleteExercise','danger')}
      </div>
      <div class="history-edit"></div>
    </section>`;
  }).join('');
  return `<details data-record="${record}">
    <summary>${esc(entry.name)} · ${date(entry.end)}</summary>
    ${exercises}
    ${btn('Excluir sessão','deleteRecord','danger')}
  </details>`;
}

function historyView(){
  app.innerHTML=`<h1>Histórico</h1>
    <section class="card">
      <h2>Backup dos meus dados</h2>
      <p id="lastBackup" role="status">${backupLabel()}</p>
      <p>Salve as fichas, os treinos próprios, a sessão em andamento e o histórico em um arquivo.</p>
      <div class="actions">
        ${btn('Exportar backup','backup','primary')}
        ${btn('Restaurar backup','restore')}
      </div>
      <input type="file" id="restoreFile" accept=".json,application/json" hidden>
    </section>
    ${db.history.length?db.history.map(historyEntry).join(''):'<div class="card">Ao salvar um exercício, suas cargas e repetições aparecerão aqui.</div>'}
    ${undoNotice()}`;
  $('#restoreFile').onchange=restoreBackup;
}

// As exclusões ficam apenas na memória enquanto o histórico estiver aberto.
const historyUndo=[];

function undoNotice(){
  const last=historyUndo[historyUndo.length-1];
  if(!last)return '';
  const message=last.whole?'Sessão excluída.':'Exercício excluído.';
  return `<div class="undo-space">
    <div class="undo-notice" role="status">
      <span>${message}</span>
      ${btn('Desfazer','undoHistory','primary')}
    </div>
  </div>`;
}

function undoHistory(){
  const last=historyUndo[historyUndo.length-1];
  if(!last)return;
  const next=copy(db);
  // A exclusão do último exercício também remove a sessão.
  next.history.splice(last.record,last.whole?0:1,last.original);
  if(!save(next))return;
  historyUndo.pop();
  render();
  const details=$('details[data-record="'+last.record+'"]');
  details.open=true;
  details.scrollIntoView?.({block:'nearest'});
  tell(historyUndo.length?'':'Exclusão desfeita.');
}

function updateHistory(record,itemIndex,rows){
  const original=db.history[record];
  const next=copy(db);
  const entry=next.history[record];
  if(itemIndex===null||(!rows&&entry.items.length===1)){
    next.history.splice(record,1);
  }else{
    const item=entry.items[itemIndex];
    entry.logs=entry.logs.filter(log=>log.index!==itemIndex);
    if(rows){
      for(const row of rows)entry.logs.push({...row,index:itemIndex,unit:item.unit});
    }else{
      entry.items.splice(itemIndex,1);
      for(const log of entry.logs)if(log.index>itemIndex)log.index--;
    }
  }
  if(!save(next))return;
  if(rows)historyUndo.length=0;
  else historyUndo.push({record,original,whole:!next.history.includes(entry)});
  render();
  if(next.history.includes(entry)){
    const details=$('details[data-record="'+record+'"]');
    details.open=true;
    details.scrollIntoView?.({block:'nearest'});
  }
  tell(rows?'Registro atualizado.':'');
}

function historyAction(button){
  const record=Number(button.closest('[data-record]').dataset.record);
  const entry=db.history[record];
  const card=button.closest('[data-exercise]');
  if(!card){
    if(confirm('Excluir toda a sessão “'+entry.name+'” de '+date(entry.end)+'?'))updateHistory(record,null,null);
    return;
  }
  const itemIndex=Number(card.dataset.exercise);
  const item=entry.items[itemIndex];
  if(button.dataset.act==='deleteExercise'){
    const message=entry.items.length===1?' A sessão ficará vazia e também será excluída.':'';
    if(confirm('Excluir “'+item.name+'” de '+date(entry.end)+'?'+message))updateHistory(record,itemIndex,null);
    return;
  }
  const logs=previousSets(entry,item);
  const box=card.querySelector('.history-edit');
  if(box.firstElementChild){box.replaceChildren();return}
  box.innerHTML=`<form class="single-entry">
    ${field('Séries','sets',logs.length,'number','min="1" max="'+Math.max(50,logs.length)+'" required')}
    <div class="set-fields"></div>
    <div class="actions"><button class="primary">Salvar alterações</button>
      <button type="button" class="discard">Cancelar</button></div>
  </form>`;
  const form=box.querySelector('form');
  const refresh=()=>showSetFields(form,item,logs);
  refresh();
  form.elements.sets.oninput=refresh;
  form.querySelector('.discard').onclick=()=>box.replaceChildren();
  form.onsubmit=e=>{
    e.preventDefault();
    refresh();
    if(!form.reportValidity())return;
    const data=new FormData(form);
    const rows=Array.from({length:Number(data.get('sets'))},(_,i)=>({
      reps:Number(data.get('rep'+i)),load:data.get('load'+i)||''
    }));
    updateHistory(record,itemIndex,rows);
  };
}

function teacher(){
 if(editing){editor();return}
 app.innerHTML='<h1>Modo professor</h1><p class="muted">Monte a sequência e marque os aparelhos que entram na ficha. Alterações valem para o próximo treino.</p>'+fichaSelector()+'<form id="titleform" class="card">'+field('Nome da ficha','name',db.plan.name,'text','required maxlength="80"')+'<button>Salvar nome</button></form><div class="row"><h2>Catálogo de aparelhos</h2>'+btn('+ Aparelho','add')+'</div>'+db.plan.items.map((x,i)=>!allowedExercise(db.plan,x)?'':'<article class="card" data-i="'+i+'"><div class="exercise">'+thumb(x,i)+'<div><h3>'+esc(x.name)+'</h3><small>'+esc(target(x))+'</small></div></div><label><input type="checkbox" data-include '+(x.included?'checked':'')+'> Incluir na ficha</label><div class="actions">'+btn('Editar','edit')+(i?btn('↑ Subir','up'):'')+(i<db.plan.items.length-1?btn('↓ Descer','down'):'')+'</div></article>').join('')+'<section class="card"><h2>Transferir ficha</h2><p>Exporte a ficha e abra o arquivo no outro celular pelo botão Importar ficha.</p><div class="actions">'+btn('Exportar ficha','export')+btn('Importar ficha','import')+'</div><input type="file" id="importFile" accept=".json,application/json" hidden></section>';
 $('#titleform').onsubmit=e=>{e.preventDefault();const name=e.target.elements.name.value.trim();if(name&&change(d=>d.plan.name=name))tell('Nome salvo.')};
 $('#importFile').onchange=importPlan;
}
function editor(){
 const x=editing;
 app.innerHTML='<h1>'+ (db.plan.items.some(y=>y.id===x.id)?'Editar aparelho':'Novo aparelho')+'</h1><form id="editform" class="card">'+field('Nome do aparelho','name',x.name,'text','required maxlength="80"')+field('Número ou etiqueta','number',x.number,'text','maxlength="40"')+'<div class="grid">'+field('Séries','sets',x.sets,'number','min="1" max="50"')+field('Repetições','reps',x.reps,'number','min="1" max="999"')+'</div><label>Como contar a carga<select name="unit">'+units.map(u=>'<option '+(u===x.unit?'selected':'')+'>'+u+'</option>').join('')+'</select></label>'+field('Carga orientada','load',x.load,'number','min="0" max="9999" step="any"')+field('Descanso em segundos','rest',x.rest,'number','min="0" max="3600"')+'<label>Regulagem e orientações<textarea name="note" maxlength="1000">'+esc(x.note)+'</textarea></label>'+field('Exercícios similares','similar',x.similar||'','text','maxlength="240"')+'<label>Foto do aparelho<input name="photo" type="file" accept="image/*"></label>'+(x.photo?'<img class="thumb" alt="Foto atual" src="'+esc(x.photo)+'"><label><input type="checkbox" name="removePhoto"> Remover foto atual</label>':'')+'<div class="actions"><button class="primary">Salvar aparelho</button><button type="button" data-act="cancel">Cancelar</button></div></form>';
 const form=$('#editform'), f=form.elements;
 function sync(){f.load.disabled=f.unit.value==='peso corporal';f.load.required=false}
 sync();f.unit.onchange=sync;
 form.onsubmit=async e=>{e.preventDefault();const data=new FormData(form), name=data.get('name').trim();if(!name){tell('Informe o nome do aparelho.');return}form.querySelector('button').disabled=true;
 try{const photo=f.photo.files[0]?await resize(f.photo.files[0]):f.removePhoto?.checked?'':x.photo;
 if(!form.isConnected)return;
 const item={...x,name,photo,number:data.get('number').trim(),unit:data.get('unit'),load:data.get('load')||'',sets:data.get('sets')===''?null:Number(data.get('sets')),reps:data.get('reps')===''?null:Number(data.get('reps')),rest:data.get('rest')===''?null:Number(data.get('rest')),similar:data.get('similar').trim(),note:data.get('note').trim()};
 const d=copy(db),i=d.plan.items.findIndex(y=>y.id===x.id);if(i<0)d.plan.items.push(item);else d.plan.items[i]=item;if(save(d)){editing=null;render();tell('Aparelho salvo.')}
 }catch{tell('Não foi possível ler a foto. Tente uma imagem JPEG ou PNG.')}finally{form.querySelector('button').disabled=false}};
}
async function resize(file){const url=URL.createObjectURL(file);try{const img=new Image();img.src=url;await img.decode();const scale=Math.min(1,680/Math.max(img.width,img.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);return canvas.toDataURL('image/jpeg',0.72)}finally{URL.revokeObjectURL(url)}}
function validPlan(p){
 const str=(x,max)=>typeof x==='string'&&x.length<=max;
 const int=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max;
 return p&&str(p.name,80)&&p.name.trim()&&Array.isArray(p.items)&&p.items.length<=500&&p.items.every(x=>x&&str(x.id,100)&&x.id&&str(x.name,80)&&x.name.trim()&&str(x.number,40)&&str(x.note,1000)&&typeof x.included==='boolean'&&units.includes(x.unit)&&str(x.load,32)&&(x.unit==='peso corporal'||(Number.isFinite(+x.load)&&+x.load>=0&&+x.load<=9999))&&(x.sets===null||int(x.sets,1,50))&&(x.reps===null||int(x.reps,1,999))&&(x.rest===null||int(x.rest,0,3600))&&str(x.photo,2000000)&&(!x.photo||/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(x.photo)))&&new Set(p.items.map(x=>x.id)).size===p.items.length;
}
async function importPlan(e){const file=e.target.files[0];if(!file)return;try{if(file.size>7000000)throw Error();const data=JSON.parse(await file.text());if(data.format!=='sd-treino-1'||!validPlan(data.plan))throw Error();if(confirm('Substituir a ficha atual por “'+data.plan.name+'”? O histórico e o treino em andamento serão preservados.')){if(change(d=>d.plan={...data.plan,id:d.plan.id,group:d.plan.group,examples:false}))tell('Ficha importada.')}}catch{tell('Arquivo inválido. Selecione uma ficha JSON exportada pelo app.')}e.target.value=''}
app.onchange=e=>{if(e.target.id==='ficha'){change(d=>d.plan=d.plans[Number(e.target.value)]);return}if(e.target.hasAttribute('data-include')){const i=Number(e.target.closest('[data-i]').dataset.i);if(!change(d=>d.plan.items[i].included=e.target.checked))render()}};
app.onclick=e=>{const b=e.target.closest('[data-act]');if(!b)return;const i=Number(b.closest('[data-i]')?.dataset.i);
 switch(b.dataset.act){
 case 'undoHistory':undoHistory();break;
 case 'backup':downloadBackup();break;
 case 'restore':$('#restoreFile').click();break;
 case 'editHistory':case 'deleteExercise':case 'deleteRecord':historyAction(b);break;
 case 'cancelWorkout':cancelWorkout();break;
 case 'deleteMine':deletePersonal(i);break;
 case 'zoom':showPicture(b);break;
 case 'pick':pickMachine(Number(b.dataset.index));break;
 case 'createMine':openSequence();break;
 case 'editMine':openSequence(db.personal[i]);break;
 case 'editLive':openSequence(db.live,true);break;
 case 'startMine':
   if(!db.live && save({...db,live:personalSession(db.personal[i])}))go('session');
   break;
 case 'moveUp':case 'moveDown':case 'removeMine':moveItem(b.dataset.act,i);break;
 case 'saveMine':case 'runMine':saveSequence(b.dataset.act==='runMine');break;
 case 'cancelMine':sequence=null;go('home');break;
 case 'group':openGroup=openGroup===b.dataset.group?'':b.dataset.group;render();break;
 case 'exercise':toggleExercise(b);break;
 case 'restOne':restOne(b);break;
 case 'start':if(db.live?.personal)go('session');break;
 case 'skip':change(d=>d.live.until=0);break;
 case 'add':editing=blank();render();break;
 case 'edit':editing=copy(db.plan.items[i]);render();window.scrollTo(0,0);break;
 case 'cancel':editing=null;render();break;
 case 'up':case 'down':{const j=i+(b.dataset.act==='up'?-1:1);change(d=>{const a=d.plan.items;[a[i],a[j]]=[a[j],a[i]]});break}
 case 'export':{const url=URL.createObjectURL(new Blob([JSON.stringify({format:'sd-treino-1',plan:db.plan},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='ficha-de-treino.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);break}
 case 'import':$('#importFile').click();break;
 }};
render();
if(!preview && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol))navigator.serviceWorker.register('./sw.js').catch(()=>tell('O navegador não conseguiu preparar o acesso offline.'));

document.getElementById('copyContact').addEventListener('click',async ()=>{
  const input=document.getElementById('contactText');
  const status=document.getElementById('contactStatus');
  try{
    await navigator.clipboard.writeText(input.value);
    input.hidden=true;
    status.textContent='E-mail copiado.';
  }catch{
    input.hidden=false;
    input.focus();
    input.select();
    input.setSelectionRange(0,input.value.length);
    status.textContent='Toque e segure o endereço acima e escolha Copiar.';
  }
});
