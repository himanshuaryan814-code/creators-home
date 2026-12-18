import {company as c,projects as ps,media,film,filmId,item,chapters} from './data.js'
import {url,link,external,photo,icon,find,cards,all,detail,visit,enquire,chapter,prevnext,money,payment,caption,empty,address} from './ui.js'
const $=(q,e=document)=>e.querySelector(q), $$=(q,e=document)=>[...e.querySelectorAll(q)]
const params=new URLSearchParams(location.search)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const menu=$('#menu'),nav=$('nav'),header=$('header')
function closeNav(){
 nav.classList.remove('open')
 menu.setAttribute('aria-expanded','false')
 menu.innerHTML=icon('menu')
 $$('nav details').forEach(d=>d.open=false)
}
menu.onclick=()=>{
 if(nav.classList.contains('open'))return closeNav()
 nav.classList.add('open')
 menu.setAttribute('aria-expanded','true')
 menu.innerHTML=icon('close')
 $('summary',nav).focus()
}
document.addEventListener('click',e=>{
 if(!header.contains(e.target))closeNav()
 $$('nav details').forEach(d=>{if(!d.contains(e.target))d.open=false})
})
header.addEventListener('focusout',e=>{if(e.relatedTarget&&!header.contains(e.relatedTarget))closeNav()})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('nav.open,nav details[open]')){
  const target=nav.classList.contains('open')?menu:$('nav details[open] summary')
  closeNav();target.focus()
 }
})
const scroll=()=>header.classList.toggle('solid',scrollY>40)
scroll();addEventListener('scroll',scroll,{passive:true})

let noticeTimer
function notice(text){
 $('#notice').textContent=text
 clearTimeout(noticeTimer)
 noticeTimer=setTimeout(()=>$('#notice').textContent='',3300)
}
function load(key){
 try{return [...new Set(JSON.parse(localStorage.getItem('ch:'+key)||'[]'))].filter(find)}catch{return []}
}
function store(key,value){
 try{localStorage.setItem('ch:'+key,JSON.stringify(value))}catch{notice('Browser storage unavailable. Changes will only last for this page.')}
}
let saved=load('saved'),choices=load('choices').slice(0,3)
const comparing=$('#comparison')
if(comparing&&params.has('projects')){
 choices=[...new Set(params.get('projects').split(','))].filter(find).slice(0,3)
 store('choices',choices)
}
let example=params.get('units')==='3'&&choices.join(',')==='the-neem-court,juniper-floors'
function sync(){
 $$('.saveCount').forEach(s=>s.textContent=saved.length?' ('+saved.length+')':'')
 $$('[data-save]').forEach(b=>{
  const on=saved.includes(b.dataset.save)
  b.setAttribute('aria-pressed',on)
  b.title=(on?'Remove from saved projects':'Save project')
  b.setAttribute('aria-label',(on?'Unsave ':'Save ')+find(b.dataset.save).name)
 })
 $$('[data-compare]').forEach(b=>{
  const on=choices.includes(b.dataset.compare)
  b.setAttribute('aria-pressed',on)
  $('span',b).textContent=on?'Selected':'Compare'
 })
 const tray=$('#tray')
 tray.hidden=!!comparing||!choices.length||!$('[data-compare]')
 document.body.classList.toggle('hasTray',!tray.hidden)
 if(!tray.hidden)tray.innerHTML=`<span>${choices.length} of 3 selected</span>${link('compare',choices.length>1?'Compare now':'Add a project','btn')}<button aria-label="Clear comparison" data-clear>${icon('close')}</button>`
}
function savedPage(){
 if(!$('#saved'))return
 $('#saved').innerHTML=saved.length?`<div class="cards">${cards(saved.map(find),true)}</div>`:empty('Start a shortlist','Use the heart on a project to keep it here for your next visit.')
}
function drawComparison(){
 if(!comparing)return
 const current=choices.map(find), remaining=ps.filter(p=>!choices.includes(p.slug))
 let html=`<div class="row pick">${choices.length<3?`<label>Add a project<select id="pick"><option value="">Choose a project</option>${remaining.map(p=>`<option value="${p.slug}">${p.name}</option>`).join('')}</select></label>`:''}${choices.length?'<button class="line" data-clear>Clear selection</button>':''}${link('properties','Browse projects','line')}</div>`
 if(!choices.length)html+=empty('Which homes are you considering?','Try the 3 BHK comparison for The Neem Court and Juniper Floors.',`<a class="btn" href="?projects=the-neem-court,juniper-floors&units=3">Compare these homes</a>`)
 else{
  if(example)html+='<p class="trade">The Neem Court offers 120 sq ft more carpet area for ₹4 lakh more, with a later move.</p>'
  const rows=[
   ['Locality',address],['Type',p=>p.type],['Configuration',p=>example?'3 BHK':p.config],
   ['Area',p=>example?p.areas.at(-1).toLocaleString('en-IN')+' '+p.unit:p.area],
   ['Demo price',p=>example?p.price.split('–').at(-1):p.price],['Timing',p=>p.timing],
   ['Contact',enquire]]
  html+=`<div class="tablebox" tabindex="0"><table><thead><tr><th>Demo listing</th>${current.map(p=>`<th>${link(detail(p),photo(p.slug)+p.name)}<button class="line" data-drop="${p.slug}">Remove</button></th>`).join('')}</tr></thead><tbody>${rows.map(([label,get])=>`<tr><th scope="row">${label}</th>${current.map(p=>`<td>${get(p)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
 }
 comparing.innerHTML=html
 if($('#pick'))$('#pick').onchange=e=>{if(e.target.value)updateChoices([...choices,e.target.value])}
}
function updateChoices(ids){
 if(ids.length>3){notice('Remove a project before adding another. You can compare up to three.');return}
 choices=ids;example=false
 if(comparing)history.replaceState(null,'',location.pathname+'?projects='+choices.join(','))
 store('choices',choices);drawComparison();sync()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset,slug=d.save||d.remove
 if(slug){
  const removing=saved.includes(slug)
  saved=removing?saved.filter(x=>x!==slug):[...saved,slug]
  notice(removing?'Removed from saved projects':'Project saved')
  store('saved',saved);savedPage();sync()
 }
 const id=d.compare||d.drop
 if(id)updateChoices(choices.includes(id)?choices.filter(x=>x!==id):[...choices,id])
 if('clear' in d)updateChoices([])
})
savedPage();drawComparison();sync()
addEventListener('pageshow',e=>{
 if(e.persisted){saved=load('saved');choices=load('choices');example=example&&choices.join(',')==='the-neem-court,juniper-floors';savedPage();drawComparison();sync()}
})
const filters=$('#filters')
if(filters){
 const fields=[...filters.elements].filter(e=>e.name)
 for(const el of fields)el.value=params.get(el.name)||''
 function filter(){
  const f=Object.fromEntries(new FormData(filters))
  const blocked=f.type&&!ps.some(p=>p.type===f.type&&p.bhk.length)
  filters.elements.bhk.disabled=!!blocked
  if(blocked){filters.elements.bhk.value='';f.bhk=''}
  const results=ps.filter(p=>
    (p.name+' '+address(p)).toLowerCase().includes(f.q.trim().toLowerCase())&&
    (!f.locality||f.locality===p.locality)&&(!f.type||f.type===p.type)&&
    (!f.stage||f.stage===p.stage)&&(!f.bhk||p.bhk.includes(+f.bhk))&&(!f.max||p.prices[0]<=+f.max))
  if(f.sort)results.sort((a,b)=>(a.prices[0]-b.prices[0])*(f.sort==='asc'?1:-1))
  const query=new URLSearchParams()
  $('#applied').innerHTML=fields.filter(el=>el.value).map(el=>{
   query.set(el.name,el.value)
   return `<button data-reset="${el.name}">${esc(el.selectedOptions?.[0]?.text||el.value)} ${icon('close')}</button>`
  }).join('')
  history.replaceState(null,'',location.pathname+(query.size?'?'+query:''))
  $('#count').textContent=results.length+' project'+(results.length===1?'':'s')
  $('#results').innerHTML=results.length?cards(results):empty('No matching projects','Try a higher maximum price or remove a filter.','<button class="btn" data-reset="all">Reset filters</button>')
  sync()
 }
 filters.oninput=filter
 filters.onsubmit=e=>e.preventDefault()
 filters.onreset=e=>{e.preventDefault();fields.forEach(el=>el.value='');filter()}
 document.addEventListener('click',e=>{
  const key=e.target.closest('[data-reset]')?.dataset.reset
  if(key==='all')filters.reset()
  else if(key){filters.elements[key].value='';filter()}
 })
 filter()
}
if($('.calculator')){
 const fields=$$('.calculator input')
 function update(){
  const values=fields.map(f=>f.valueAsNumber)
  const result=fields.every(f=>f.value&&f.validity.valid)?payment(...values):null
  for(let i=0;i<4;i++)$('#out'+i).textContent=result?money(result[i]):'—'
  $('#calcHint').textContent=result?'Monthly reducing-balance estimate. Fees excluded.':'Enter a positive loan, 0–100% interest and 1–60 whole years.'
 }
 fields.forEach(f=>f.oninput=update);update()
}
const form=$('.enquiry')
if(form){
 const field=k=>form.elements.namedItem(k),method=field('Contact method'),contact=field('Contact'),project=field('Project'),date=field('Preferred date')
 const contacts={}
 let last=method.value
 method.onchange=()=>{
  contacts[last]=contact.value;last=method.value
  const phone=last==='Phone'
  contact.type=contact.autocomplete=phone?'tel':'email'
  $('#contactLabel').textContent=phone?'Phone number':'Email address'
  contact.value=contacts[last]||'';contact.setCustomValidity('')
 }
 contact.oninput=()=>contact.setCustomValidity('')
 if(find(params.get('project')))project.value=params.get('project')
 project.onchange=()=>{
  const p=find(project.value)
  if($('#selected'))$('#selected').innerHTML=p?`<p>${p.name} · ${p.locality}</p>${photo(p.slug)}`:''
 }
 project.onchange()
 if(date)date.min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format(new Date())
 form.onsubmit=e=>{
  e.preventDefault()
  if(method.value==='Phone'&&(!/^\+?[\d ()-]+$/.test(contact.value)||!/^\d{7,15}$/.test(contact.value.replace(/\D/g,'')))){
   contact.setCustomValidity('Please enter a valid phone number.');contact.reportValidity();return
  }
  const data=new FormData(form),p=find(project.value)
  data.set('Project',p?p.name+' (demo listing)':'Help me shortlist')
  const subject=(date?'Site visit request':'Property enquiry')+(p?' – '+p.name:'')
  const body=[...data].map(([k,v])=>k+': '+v).join('\n')
  $('#draft').textContent='Send the draft in your email app to complete the request. If it did not open, email '+c.email+' or call '+c.phone+'.'
  location.href='mailto:'+c.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
 }
}
if($('#copy'))$('#copy').onclick=async()=>{
 const s=$('#copy span'); $('#copy + input')?.remove()
 try{await navigator.clipboard.writeText(c.code);s.textContent='Plus Code copied'}
 catch{s.textContent='Select to copy';const input=document.createElement('input');input.value=c.code;input.readOnly=true;$('#copy').after(input);input.select()}
 setTimeout(()=>s.textContent='Copy Plus Code',3000)
}
let chapterIndex=0
function turn(n){chapterIndex=(chapterIndex+n+chapters.length)%chapters.length;$('#chapter').innerHTML=chapter(chapterIndex)}
const chaptersBox=$('#chapters')
if(chaptersBox){
 let start
 chaptersBox.ontouchstart=e=>start=e.touches[0]
 chaptersBox.ontouchend=e=>{
  const t=e.changedTouches[0],dx=t.clientX-start.clientX
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(t.clientY-start.clientY))turn(dx<0?1:-1)
 }
 chaptersBox.onclick=e=>{const b=e.target.closest('[data-dir]');if(b)turn(+b.dataset.dir)}
}
for(const b of $$('[data-filter]'))b.onclick=()=>{
 $$('[data-filter]').forEach(t=>t.setAttribute('aria-pressed',t===b))
 $$('[data-kind]').forEach(d=>d.hidden=b.dataset.filter!=='All'&&d.dataset.kind!==b.dataset.filter)
}
const modal=$('dialog'),viewer=$('#viewer'),toggle=$('#toggle')
let player,playing=false,resume=false,active,photos=[],pos
function showPhoto(i){
 pos=(i+photos.length)%photos.length
 const m=item(photos[pos])
 if(!$('.turns',viewer))viewer.innerHTML='<figure aria-live="polite"></figure>'+prevnext()
 $('figure',viewer).innerHTML=photo(m.id,true,'100vw')+'<figcaption>'+caption(m)+'</figcaption>'
}
function openViewer(el){
 active=el;resume=playing
 if(playing)player.pauseVideo()
 if(el.hasAttribute('data-watch')){
  viewer.innerHTML=`<iframe title="Illustrative film from Visakhapatnam" src="https://www.youtube.com/embed/${filmId}?autoplay=1&playsinline=1&controls=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><p>Illustrative footage · Visakhapatnam &nbsp; ${external(film.source,'Watch on YouTube')}</p>`
 }else{
  photos=[...new Set($$('[data-photo]').map(b=>b.dataset.photo))]
  showPhoto(photos.indexOf(el.dataset.photo))
 }
 modal.showModal()
}
$$('[data-watch],[data-photo]').forEach(el=>el.onclick=()=>openViewer(el))
modal.onclick=e=>{
 if(e.target===modal||e.target.closest('#close'))modal.close()
 const b=e.target.closest('[data-dir]')
 if(b)showPhoto(pos+Number(b.dataset.dir))
}
modal.onclose=()=>{
 viewer.innerHTML='';active?.focus({preventScroll:true})
 if(resume)player?.playVideo()
}
document.addEventListener('keydown',e=>{
 const n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0
 if(!n)return
 if(modal.open&&$('figure',viewer))showPhoto(pos+n)
 else if(chaptersBox?.contains(e.target))turn(n)
})
if(toggle){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const movie=$('.movie')
 let paused=reduced.matches
 let revealTimer
 function cover(){
  clearTimeout(revealTimer)
  movie.classList.remove('visible')
 }
 function revealAfterStartup(){
  if(movie.classList.contains('visible'))return
  clearTimeout(revealTimer)
  const first=player.getCurrentTime()
  function check(){
   if(!playing||paused||modal.open||player.getPlayerState()!==1)return
   if(player.getCurrentTime()-first<2){
    revealTimer=setTimeout(check,120)
    return
   }
   movie.classList.add('visible')
  }
  revealTimer=setTimeout(check,2100)
 }
 function state(on){
  playing=on
  toggle.hidden=false
  toggle.innerHTML=icon(on?'pause':'play')
  toggle.setAttribute('aria-label',(on?'Pause':'Play')+' background video')
  if(on)revealAfterStartup()
  else cover()
 }
 function suppressCaptions(target){
  try{target.unloadModule?.('captions')}catch{}
 }
 function start(target){
  target.mute()
  suppressCaptions(target)
  target.playVideo()
 }
 function syncState({target,data}){
  if(data===1){
   if(paused||modal.open){target.pauseVideo();return}
   suppressCaptions(target)
   state(true)
  }else if(data===0){
   state(false)
   if(!paused&&!modal.open){target.seekTo(0,true);start(target)}
  }else if(data===3){cover()}
  else state(false)
 }
 function fallback(){state(false);toggle.hidden=true}
 function connect(){
  player=new YT.Player('player',{events:{
   onReady:({target})=>{
    target.mute()
    suppressCaptions(target)
    if(paused||modal.open){target.pauseVideo();state(false)}
    else if(target.getPlayerState()===1)state(true)
    else {state(false);start(target)}
   },
   onApiChange:({target})=>suppressCaptions(target),
   onStateChange:syncState,
   onAutoplayBlocked:()=>state(false),onError:fallback
  }})
 }
 toggle.onclick=()=>{
  paused=playing
  if(paused){state(false);player.pauseVideo()}
  else start(player)
 }
 $('.hero').addEventListener('click',e=>{
  if(e.target.closest('a,button')||!player?.playVideo||window.getSelection()?.toString())return
  if(playing){paused=true;state(false);player.pauseVideo();return}
  paused=false
  start(player)
 })
 if(window.YT?.Player)connect()
 else window.onYouTubeIframeAPIReady=connect
 reduced.onchange=()=>{
  paused=reduced.matches
  if(!player?.pauseVideo)return
  if(paused){state(false);player.pauseVideo()}else start(player)
 }
}
// One visible slide per carousel. Animate adjacent panels, including last to first.
for(const carousel of $$('.rotator')){
 const stage=$('.stage',carousel),slides=$$('.panel',stage),toggle=$('[data-auto]',carousel)
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const caption=$('[data-caption]',carousel)
 let index=0,timer,visible=false,paused=motion.matches,drag=null,swiped=false,hover=false
 function schedule(){
  clearTimeout(timer)
  toggle.innerHTML=icon(paused?'play':'pause')
  toggle.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')
  if(!visible||paused||hover||document.hidden||modal.open||drag||stage.contains(document.activeElement))return
  timer=setTimeout(()=>advance(1),Number(carousel.dataset.period))
 }
 function advance(dir){
  const old=slides[index]
  index=(index+dir+slides.length)%slides.length
  const next=slides[index]
  for(const s of slides)s.getAnimations().forEach(a=>a.cancel())
  old.inert=true
  next.inert=false
  if(!motion.matches){
   const options={duration:carousel.classList.contains("testimonials")?340:680,easing:'cubic-bezier(.25,.75,.24,1)'}
   old.animate([{visibility:'visible',transform:'translateX(0)'},{visibility:'visible',transform:'translateX('+(-dir*100)+'%)'}],options)
   next.animate([{transform:'translateX('+(dir*100)+'%)'},{transform:'translateX(0)'}],options)
  }
  if(caption)caption.textContent=item(next.dataset.photo).caption
  $('.slide-number',carousel).textContent=(index+1)+' / '+slides.length
  schedule()
 }
 toggle.onclick=()=>{paused=!paused;schedule()}
 $$('[data-step]',carousel).forEach(b=>b.onclick=()=>advance(+b.dataset.step))
 carousel.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  const focused=stage.contains(document.activeElement)
  advance(e.key==='ArrowRight'?1:-1)
  if(focused)slides[index].focus({preventScroll:true})
 })
 stage.addEventListener('focusin',schedule)
 stage.addEventListener('focusout',()=>queueMicrotask(schedule))
 stage.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;schedule()}})
 stage.addEventListener('pointerleave',()=>{hover=false;schedule()})
 stage.addEventListener('pointerdown',e=>{swiped=false;drag=[e.clientX,e.clientY];schedule()})
 stage.addEventListener('pointercancel',()=>{drag=null;schedule()})
 window.addEventListener('pointerup',e=>{
  if(!drag)return
  const dx=e.clientX-drag[0],dy=e.clientY-drag[1];drag=null
  if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)){swiped=true;advance(dx<0?1:-1)}
  else schedule()
 })
 stage.addEventListener('click',e=>{if(swiped&&e.detail){e.stopPropagation();e.preventDefault();swiped=false}},true)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:0.15}).observe(stage)
 document.addEventListener('visibilitychange',schedule)
 modal.addEventListener('close',schedule)
 motion.addEventListener('change',()=>{paused=motion.matches;schedule()})
 schedule()
}
