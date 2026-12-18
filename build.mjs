import fs from 'node:fs'
import {company as c,projects as ps,localities,media,film,filmId,item,steps,chapters,faq,reviews,launch,ready,building} from './data.js'
import {url,link as a,external as out,photo,icon,card,cards,compare,all,save,demo,price,visit,enquire,imageCard,detail,watch,chapter,prevnext,thumb,gridNote,tel,email,address,empty} from './ui.js'

const names={'':'Home',properties:'All Projects','new-launches':'New Launches','ready-to-move':'Ready to Move',localities:'Localities',compare:'Compare Projects',saved:'Saved Projects',about:'About Creators Home',founder:'Founder & Team',process:'Our Advisory Process','buyers-guide':'Buyer’s Guide','investors-guide':'Investor’s Guide',gallery:'Gallery & Films',emi:'EMI Calculator',reviews:'Client Reviews',faq:'Frequently Asked Questions',contact:'Contact & Office',visit:'Book a Site Visit',privacy:'Privacy'}
const groups={'Projects':['properties','new-launches','ready-to-move','localities','compare','saved'],'About':['about','founder','process','gallery','reviews'],'Buyer Tools':['buyers-guide','investors-guide','emi','faq']}
const mark=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" fill="none" stroke="#EDC476" stroke-width="3" aria-hidden="true"><circle cx="25" cy="25" r="22"/><path stroke-linecap="round" stroke-width="3.7" d="M33 16a12 12 0 1 0 0 18"/></svg>`
const wordmark=mark+'<span>Creators</span> <span class="homeLine">Home</span>'
const brand=a('',wordmark,'brand')
const intro=`<div class="intro" aria-hidden="true"><div class="brand">${wordmark}<span class="trust-line">15+ Years of Trust</span></div><div class="progress"></div></div>
<script>
(function(){
 const cover=document.querySelector('.intro')
 const type=performance.getEntriesByType('navigation')[0]?.type
 const internal=document.referrer&&new URL(document.referrer).origin===location.origin
 if(type==='back_forward'||(internal&&type!=='reload')||matchMedia('(prefers-reduced-motion: reduce)').matches){
   cover.remove();return
 }
 const end=()=>cover.remove()
 cover.addEventListener('animationend',event=>{if(event.target===cover)end()})
 window.addEventListener('pagehide',end,{once:true})
 document.addEventListener('keydown',end,{once:true})
 setTimeout(end,1950)
})()
</script>`
const navlinks=keys=>keys.map(k=>a(k,names[k]+(k==='saved'?'<span class="saveCount"></span>':''))).join('')
const header=`<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap mast">${brand}
<nav id="nav" aria-label="Main">${Object.entries(groups).map(([label,keys])=>`<details><summary>${label} ${icon('down')}</summary><div>${navlinks(keys)}</div></details>`).join('')}${a('contact','Contact')}${visit(null,'btn mobileVisit')}</nav>
<div class="extras">${visit(null,'btn topVisit')}<button id="menu" aria-expanded="false" aria-controls="nav" aria-label="Menu">${icon('menu')}</button></div></div></header>`
const footer=`<footer class="dark"><div class="wrap"><div class="footgrid"><div>${brand}<p>Property advisory in Greater Noida West, Noida and Delhi NCR.</p>${tel}<br>${email}</div>
${Object.entries(groups).map(([k,keys])=>`<div><b>${k}</b>${navlinks(keys)}</div>`).join('')}<div><b>Get in touch</b>${navlinks(['contact','visit'])}${out(c.instagram,'Instagram','')}</div></div>
<div class="legal"><span>© ${new Date().getFullYear()} Creators Home</span><span>Projects, prices and architectural images are illustrative.</span>${a('privacy','Privacy')}</div><div class="credit">Built and designed by <strong>JBD Tech</strong></div></div></footer>
<div id="tray" class="dark" hidden></div><div id="notice" role="status"></div>
<dialog aria-label="Media viewer"><button id="close" aria-label="Close viewer">${icon('close')}</button><div id="viewer"></div></dialog>`
const section=(body,cls='',id='')=>`<section class="block ${cls}" ${id?'id="'+id+'"':''}><div class="wrap">${body}</div></section>`
const head=(h,tag='',intro='')=>`<div class="head">${tag?`<p class="kicker">${tag}</p>`:''}<h1>${h}</h1>${intro?`<p class="lede">${intro}</p>`:''}</div>`
const title=(h,right='')=>`<div class="title"><h2>${h}</h2>${right}</div>`
const hero=`<section class="hero dark">
${photo('hero',true,'100vw')}<div class="movie" inert aria-hidden="true"><iframe id="player" title="Background video" tabindex="-1" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
<script>
(function(){
 const auto=matchMedia('(prefers-reduced-motion: reduce)').matches?'0':'1'
 const options=new URLSearchParams({autoplay:auto,mute:1,loop:1,playlist:'${filmId}',playsinline:1,controls:0,disablekb:1,fs:0,rel:0,iv_load_policy:3,cc_load_policy:0,enablejsapi:1,origin:location.origin})
 document.getElementById('player').src='https://www.youtube.com/embed/${filmId}?'+options
})()
</script>
<div class="wrap heroInner"><div class="heroCopy">
<p class="kicker">Greater Noida West · Delhi NCR</p>
<h1>A clearer way to<br>find <em>your home.</em></h1>
<p class="lede">Compare the space, the full cost and the move-in timeline with a local advisor beside you.</p>
<div class="row"><a class="btn" href="#projects">Explore Projects</a>${a('visit','Book a Site Visit','btn outline')}</div></div>
<div class="controls"><button id="toggle" aria-label="Play background video" hidden>${icon('play')}</button></div>
</div></section>`
const neem=ps.find(p=>p.slug==='the-neem-court'),juniper=ps.find(p=>p.slug==='juniper-floors')
const feature=section(`<div class="projectTitle"><div><h2>Explore our projects</h2>${gridNote}</div>${all()}</div>
<article class="feature">${imageCard(neem)}
<div><p class="kicker">${neem.stage}</p><h2>${a(detail(neem),neem.name)}</h2><p class="place">${icon('pin')}${address(neem)}</p>${price(neem)}
<p>${neem.config}<br>${neem.area}<br>Expected possession · ${neem.note}</p>
<div class="row">${a(detail(neem),'View project','btn')}${compare(neem)}</div></div></article>
<div class="cards">${cards(ps.slice(1,4))}</div>`,'featured','projects')
const pair=section(`<p class="kicker">A closer comparison</p><h2>Two ways to spend around ₹1.30 crore</h2>
<div class="pair">${[neem,juniper].map(p=>`<div>${photo(p.slug)}<div><small>Demo listing · 3 BHK</small><h3>${a(detail(p),p.name)}</h3><p>${p.areas.at(-1).toLocaleString('en-IN')} sq ft carpet · ${p.price.split('–').at(-1)}<br>${p.note==='Dec 2029'?'Expected December 2029':p.stage}</p></div></div>`).join('')}</div>
<div class="title"><p>The Neem Court offers 120 sq ft more carpet area for ₹4 lakh more, with a later move.</p><a class="btn" href="${url('compare')}?projects=${neem.slug},${juniper.slug}&units=3">Compare these homes</a></div>`,'dark')
const readyList=ps.filter(p=>p.stage===ready)
const places=`<div class="places">${localities.map(l=>{
 const matches=ps.filter(p=>p.locality===l)
 return `<a href="${url('properties')}?locality=${encodeURIComponent(l)}">${photo(matches[0].slug)}<div><h3>${l}</h3><span>${matches[0].city} · ${matches.length} project${matches.length===1?'':'s'}</span></div></a>`
}).join('')}</div>`
const insignia = {
  licence:'<path d="M5 23V10l11-8 11 8v5M10 23H5m6-5v-6h7v4"/><path d="m23 16 7 3v3q0 5-7 8-7-3-7-8v-3Z"/><path d="m20 22 2 2 4-4"/>',
  time:'<circle cx="16" cy="16" r="13"/><path d="M16 7v10l6 3M6 16h1m18 0h1M16 26v-1"/>',
  reviews:'<path d="M7 4h18q4 0 4 4v13q0 4-4 4H14l-8 5v-5q-3 0-3-4V8q0-4 4-4Z"/><path d="m16 8 2 4.3 4.8.6-3.5 3.4.9 4.8-4.2-2.3-4.2 2.3.9-4.8-3.5-3.4 4.8-.6Z"/>',
  sales:'<path d="M3 28h26M6 24v-6h4v6m4 0V14h4v10m4 0V10h4v14M4 13l8-6 5 2 9-7m-6 0h6v6"/>',
  award:'<circle cx="16" cy="12" r="10"/><path d="m16 6 1.8 3.9 4.2.6-3 3 .7 4.1-3.7-2-3.7 2 .7-4.1-3-3 4.2-.6ZM9 20 6 30l5-2 3 2 2-8 2 8 3-2 5 2-3-10"/>'
}
const symbol=k=>`<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${insignia[k]}</svg>`
const founder=(short=false,main=false)=>`<div class="profile dark">
<figure>${photo('tarun-singh',main)}</figure>
<div class="profile-copy"><p class="kicker">Leadership</p><${main?'h1':'h2'}>${c.founder}</${main?'h1':'h2'}>
<p class="position">${c.role}</p>
<div class="licence">${symbol('licence')}Licensed real estate professional</div>
<ul class="achievements">
<li>${symbol('time')}<div><strong>${c.founderYears} years</strong>of real estate experience</div></li>
<li>${symbol('reviews')}<div><strong>${c.founderReviews}</strong>positive reviews</div></li>
<li>${symbol('sales')}<div><strong>${c.founderSales} sales</strong>completed in the last 3 years</div></li>
<li>${symbol('award')}<div class="award-title">${c.founderAward}</div></li>
</ul></div></div>
<div class="profile-story"><p>${short?'Mr. Singh starts each conversation with a simple question. What does this property need to do for you?':c.biography}</p>
${main?'':a('founder','Meet the founder & team','line')}</div>`
const accordion=rows=>`<div class="accord">${rows.map(([h,p])=>`<details><summary>${h}</summary><p>${p}</p></details>`).join('')}</div>`
const calc=`<div class="calculator"><div>
<label>Loan amount (₹)<input type="number" min="1" max="1000000000000" value="5000000" id="loan"></label>
<label>Annual interest rate (%)<input type="number" step="any" min="0" max="100" value="8.5" id="rate"></label>
<label>Tenure (years)<input type="number" min="1" max="60" value="20" id="years"></label></div>
<div class="repay dark" aria-live="polite">${['Monthly EMI','Principal','Total interest','Total repayment'].map((l,i)=>`<div>${l}<strong id="out${i}">—</strong></div>`).join('')}</div></div>
<p class="muted" id="calcHint">Monthly reducing-balance estimate. Fees excluded.</p>`
const teamPhotos=media.filter(m=>m.group==='team')
const teamGrid=()=>`<div class="people-grid">${teamPhotos.map(m=>thumb(m)).join('')}</div>`
const peopleSection=section(title('Our team in pictures',a('gallery','Gallery & Films','line'))+teamGrid(),'people-section')
function controls(n){
 return `<div class="slide-controls">
 <button data-step="-1" aria-label="Previous slide">${icon('prev')}</button>
 <span class="slide-number">1 / ${n}</span>
 <button data-step="1" aria-label="Next slide">${icon('next')}</button>
 <button data-auto aria-label="Pause slideshow">${icon('pause')}</button></div>`
}
const teamShow=section(`<div class="rotator team-show" data-period="4200" aria-label="Our team" role="region" aria-roledescription="carousel">
 <div class="slide-heading"><p class="kicker">Creators Home</p><h2>Our Team</h2></div>
 <div class="stage">${teamPhotos.map((m,i)=>`<button class="panel" data-photo="${m.id}" ${i?'inert':''}>${photo(m.id)}</button>`).join('')}</div>
 <div class="slide-info"><p data-caption>${teamPhotos[0].caption}</p>${controls(teamPhotos.length)}${a('gallery','View gallery','line')}</div></div>`,'dark','our-team')
function reviewStars(rating){
 const score=Number(rating)
 const stars=Array.from({length:5},(_,i)=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="${i<Math.round(score)?'currentColor':'none'}" stroke="currentColor" stroke-linejoin="round"><path d="m12 2 3 6.4 7 1-5 5 1.2 7L12 18l-6.2 3.4L7 14.4l-5-5 7-1Z"/></svg>`).join('')
 return `<span class="review-score"><span class="gold-stars" aria-hidden="true">${stars}</span><span>Overall Google rating · ${rating}/5</span></span>`
}
const reviewBlock=`<div class="rotator testimonials" data-period="2000" role="region" aria-roledescription="carousel" aria-label="Google reviews">
 <div class="slide-heading"><h2>${c.google.rating}/5 on Google</h2><p>Snapshot from ${c.google.count} reviews</p></div>
 <div class="stage">${reviews.map(([name,quote],i)=>`<blockquote class="panel" ${i?'inert':''}>“${quote}”<cite>${name}</cite>${reviewStars(c.google.rating)}</blockquote>`).join('')}</div>
 <div class="slide-info">${controls(reviews.length)}${out(c.maps,'Read reviews on Google')}</div></div>`
const office=`<div class="split office"><div><p class="kicker">Greater Noida West</p><h2>Visit our office</h2><p class="contacts">${tel}<br>${email}</p><address>${c.office}</address>
<p>Plus Code · ${c.code}<br><button class="line" id="copy">${icon('copy')}<span>Copy Plus Code</span></button></p>
<div class="row">${out(c.maps,'Get Directions','btn')}${out(c.instagram,'Instagram')}<a class="line" href="${url('contact')}#enquire">Talk to an Advisor</a></div></div>
<figure>${photo('lobby')}<figcaption>Illustrative architecture</figcaption></figure></div>`
const home=hero+feature+pair+
 section(title('Ready to move',a('ready-to-move','View all ready properties','line'))+'<div class="cards">'+cards(readyList.slice(0,3))+'</div>')+
 section(title('Browse by locality')+places,'tint')+section(founder(true))+
 section(title('How advisory works',a('process','Our advisory process','line'))+accordion(steps),'dark')+
 section(title('Estimate your EMI',a('emi','EMI Calculator','line'))+calc)+teamShow+section(reviewBlock,'tint','google-reviews')+
 section(title('Common questions',a('faq','All questions','line'))+accordion(faq.slice(0,4)))+section(office,'tint')

const select=(name,label,options,first='Any')=>`<label>${label}<select name="${name}"><option value="">${first}</option>${options.map(o=>Array.isArray(o)?`<option value="${o[0]}">${o[1]}</option>`:`<option>${o}</option>`).join('')}</select></label>`
const catalog=section(head('All Projects','The catalogue')+gridNote+`<form id="filters">
<label class="q">Search<input name="q" type="search" placeholder="Project or locality"></label>
${select('locality','Locality',localities)}
${select('type','Property type',[...new Set(ps.map(p=>p.type))])}
${select('max','Maximum price',[[80,'₹80 lakh'],[90,'₹90 lakh'],[100,'₹1 crore'],[130,'₹1.30 crore'],[150,'₹1.50 crore'],[200,'₹2 crore'],[300,'₹3 crore'],[350,'₹3.50 crore']])}
${select('bhk','Bedrooms',[2,3,4].map(n=>[n,n+' BHK']))}
${select('stage','Stage',[launch,ready,building,'Residential land'])}
${select('sort','Sort by',[['asc','Price, low to high'],['desc','Price, high to low']],'Original order')}
<button type="reset" class="line">Reset</button></form><div id="applied"></div>
<div class="title"><p id="count" role="status">12 projects</p>${a('compare','Compare Projects','line')}</div><div id="results" class="cards">${cards(ps)}</div>`)
function collection(path,records,intro){
 return section(head(names[path],'Project collection',intro)+gridNote+`<div class="cards spaced">${cards(records)}</div><div class="row spaced">${all()}${visit()}</div>`)
}
const detailPage=p=>section(`<div class="crumb">${a('properties','All Projects','line')} / ${p.name}</div>
<div class="split details"><div class="imagecard"><button class="zoom" data-photo="${p.slug}">${photo(p.slug,true)}</button>${demo}${save(p)}</div>
<div><p class="place">${icon('pin')}${address(p)}</p><h1>${p.name}</h1>${price(p)}
<p class="lede">${p.config} · ${p.area}</p><p>${p.timing}</p>
<div class="row">${visit(p)}${compare(p)}${enquire(p)}</div></div></div>
<div class="spaced">${gridNote}</div>`)+
 section(`<div class="split"><div><p class="kicker">Configuration</p><h2>${p.type==='Plot'?'Plot options':p.type==='Office'||p.type==='Retail shop'?'Commercial use':'Space & price'}</h2>
${p.areas.map((area,i)=>`<p class="unit"><b>${p.bhk[i]?p.bhk[i]+' BHK':p.config}</b> · ${area.toLocaleString('en-IN')} ${p.unit} · ${p.price.split('–')[i]}</p>`).join('')}<p>${p.stage}${p.note?' · '+([launch,building].includes(p.stage)?'Expected possession ':'')+p.note:''}</p>
<p class="muted">Sample developer · ${p.developer}<br>Property advisor · Creators Home</p></div>
<div><h3>What to check on a visit</h3><p>${p.tip}</p>${a('buyers-guide','Read the buyer’s guide','line')}</div></div>`,'tint')+
 section(title('Project gallery',enquire(p))+`<div class="gallery">${media.filter(m=>m.project===p.slug||m.id===(p.bhk.length?'living':p.type==='Plot'?'plans':'lobby')).map(m=>thumb(m)).join('')}</div>`)
const team=`<div class="split"><div><p class="kicker">${c.teamYears} years of team experience</p><h2>Who works with you</h2></div>
<div>${[['Buyer advisory','An advisor listens to your brief, checks the numbers against your budget and explains which compromises each property involves.'],['Site-visit coordination','The coordinator confirms access, arranges the route and records the questions that need a second look.'],['Documentation support','The team keeps a checklist of quotes, receipts and pending documents, and follows up with the people who need to supply them.']].map(([h,p])=>`<h3>${h}</h3><p>${p}</p>`).join('')}</div></div>`
const invite=section(`<div class="title"><div><p class="kicker">Tech Zone IV</p><h2>Bring your shortlist to our office.</h2></div>${a('contact','Contact & Office','btn')}</div>`,'dark')
const about=`<section class="editorial dark">${photo('lobby',true,'100vw')}<div class="wrap">${head('A property decision starts long before the site visit.','About Creators Home')}</div></section>`+
section(`<div class="split story"><h2>Local advice for a decision that lasts.</h2><div><p>Creators Home helps families and investors make sense of the property choices across Greater Noida West and Delhi NCR. A first conversation starts with the buyer’s budget, daily routine and move-in plans. From there, the team helps compare layouts, prepare for site visits and understand the paperwork behind a decision.</p>
<p>In our Tech Zone IV office, a shortlist might begin with a school run, an expiring lease or a parent who needs easy lift access. Those details change the questions we take to the site and the numbers we put side by side.</p>
<p>From consultation to possession, our mission is simple — helping you make confident property decisions.</p></div></div>
<div class="proof">${[[c.teamYears,'Years of team experience'],[c.founderYears,'Years in real estate for Mr. Singh'],[c.families,'Happy families'],...(c.deliveredCount&&c.deliveredRole?[[c.deliveredCount,c.deliveredRole]]:[])].map(([v,l])=>`<div><h2>${v}</h2>${l}</div>`).join('')}</div>`)+section(`<p class="kicker">Our mission</p><blockquote>“${c.mission}”</blockquote>`,'dark')+
 section(founder())+section(`<div id="chapters" tabindex="0" role="region" aria-label="Advisory chapters"><div class="split" id="chapter" aria-live="polite">${chapter(0)}</div>${prevnext()}</div>`,'tint')+section(team)+peopleSection+invite
const guide=(name,id,intro,rows)=>section(`<div class="split">${head(names[name],'Creators Home',intro)}${photo(id,true)}</div>`)+section(`<div class="guide">${rows.map(([h,t])=>`<article><h2>${h}</h2><p>${t}</p></article>`).join('')}<div class="row">${a('contact','Talk to an Advisor','btn')}${a('compare','Compare Projects','line')}</div></div>`,'tint')
const buyers=[
 ['Start with your monthly limit','Write down your savings, the amount you want to keep aside and the monthly payment you can manage. Add a separate line for rent during construction. Try the EMI calculator with a higher rate as well.'],
 ['Read the area label','Compare carpet area with carpet area. Mark usable walls and door swings on a copy of each layout. In the demo, the difference between 1,115 and 995 sq ft is 120 sq ft. Where does that space sit in the plan?'],
 ['Compare written quotes','Use a column per unit. Separate the base amount, parking, maintenance deposits, taxes, registration and move-in work. Leave missing charges marked as pending until you get an answer.'],
 ['Make a visit record','Write the date, unit number and orientation at the top of your notes. Check light, noise, access and the walk from parking. Ask which finishes are included and photograph them with permission.']
]
const investors=[
 ['How long can you hold it?','Put the booking, instalment and expected handover dates on one line. If you needed to sell a year earlier than planned, which payments would still be due?'],
 ['What will it cost to own?','Request the full acquisition cost and recurring charges. Budget for maintenance, fit-out, loan interest and gaps between occupants. Compare each option over the same period.'],
 ['Who would use this location?','Walk the route to workplaces, everyday shops and transport. Which connections are open today? Visit at peak time and check recent, comparable rental agreements where available.'],
 ['What happens if plans change?','Repeat your comparison with a delayed handover, a lower rent and a longer vacancy. Keep assumptions separate from documented amounts. Ask an independent advisor to review the risks and paperwork before committing.']
]
const gallery=section(head('Gallery & Films','Creators Home')+`<div class="row tabs">${['All','Photos','Videos'].map(t=>`<button data-filter="${t}" aria-pressed="${t==='All'}">${t}</button>`).join('')}</div>
<div data-kind="Photos" class="gallery-team"><h2>Our Team</h2>${teamGrid()}</div>
<div data-kind="Videos" class="featurefilm dark">${photo('hero',true,'100vw')}${watch}</div><p data-kind="Videos" class="muted">${film.caption}</p>
<div data-kind="Photos" class="gallery">${media.filter(m=>m.type==='photo'&&m.status!=='Instagram'&&m.group!=='team').map(m=>thumb(m)).join('')}</div>
<div class="social"><h2>On Instagram</h2>${media.filter(m=>m.status==='Instagram').map(m=>`<div data-kind="${m.type==='photo'?'Photos':'Videos'}">${out(m.source,m.caption)}</div>`).join('')}${out(c.instagram,'@creatorshome.in')}</div>`)
function form(isVisit){
 return `<form class="enquiry"><label>Your name<input name="Name" autocomplete="name" required maxlength="90" pattern=".*[^ ].*"></label>
 <label>Preferred contact method<select name="Contact method"><option>Phone</option><option>Email</option></select></label>
 <label><span id="contactLabel">Phone number</span><input name="Contact" type="tel" autocomplete="tel" required maxlength="100"></label>
 ${select('Project','Project interest',ps.map(p=>[p.slug,p.name+' · Demo']),'Help me shortlist')}
 ${isVisit?'<label>Preferred date<input type="date" required name="Preferred date"></label>':''}
 <label>Message (optional)<textarea name="Message" rows="3" maxlength="800"></textarea></label>
 <p>Review and send the draft in your email app. ${isVisit?'Your visit is a request until an advisor confirms it.':''}</p>
 <button class="btn" type="submit">Open email draft</button><p>Or call ${tel}</p><p id="draft" role="status"></p></form>`
}
const pages={
 '':home,properties:catalog,
 'new-launches':collection('new-launches',ps.filter(p=>p.stage===launch),'Compare expected possession dates and leave room in your budget for the months before handover.'),
 'ready-to-move':collection('ready-to-move',readyList,'Shortlist the units you want to walk through. Ask your advisor to confirm access, the exact floor and what is included before travelling.'),
 localities:section(head('Localities','Explore the area','Browse five localities in Greater Noida West and Sector 150 in Noida.')+places),
 compare:section(head('Compare Projects','Your shortlist','Choose two or three projects to see space, price and timing side by side.')+gridNote+'<div id="comparison"></div>'),
 saved:section(head('Saved Projects','Your shortlist','Your favourites are kept in this browser.')+'<div id="saved"></div>'),
 about,founder:section(founder(false,true))+section(team,'tint')+peopleSection+section(`<div class="split"><h2>How the team works together</h2><div><p>When a buyer needs to move before a new school term, the advisor starts with that deadline. The coordinator checks which units can be visited, while the documentation team requests a written handover schedule. The buyer can then compare the options against the same date.</p>${a('process','See the advisory process','line')}</div></div>`)+invite,
 process:guide('process','plans','From your first brief to a handover checklist, here is what you can expect at each step.',steps),
 'buyers-guide':guide('buyers-guide','living','Bring a budget, room measurements and a way to record the same details at every visit.',buyers),
 'investors-guide':guide('investors-guide','founder','Questions to take to an advisor before you commit capital to a property.',investors),
 gallery,emi:section(head('EMI Calculator','Buyer tools','Adjust the loan amount, rate and tenure to estimate the monthly payment.')+calc)+section(`<h2>Reading the breakdown</h2><p>The principal is what you borrow. Each monthly payment covers interest on the outstanding balance and reduces the loan. Total repayment includes principal and interest at a constant rate. Your lender’s fees and other charges are separate.</p>${a('buyers-guide','Buyer’s Guide','line')}`,'tint'),
 reviews:section(head('Client Reviews','Creators Home','Excerpts from our Google listing.')+reviewBlock)+invite,
 faq:section(head(names.faq,'Buyer tools')+accordion(faq))+invite,
 contact:section(head('Contact & Office')+office)+section(`<div class="split"><div><h2>Talk to an Advisor</h2><p>Tell us what you are looking for, or call ${tel}.</p>${visit()}</div>${form(false)}</div>`,'tint','enquire'),
 visit:section(`<div class="split formpage"><div>${head(names.visit,'Creators Home','Choose your preferred date and tell us how to reach you. Our team will confirm the time and meeting point.')}<p>Demo listings are illustrative. Ask for available alternatives in your preferred area.</p>${email}<div id="selected"></div></div>${form(true)}</div>`),
 privacy:section(head('Privacy','Creators Home')+`<div class="guide"><h2>Enquiry details</h2><p>The forms open your email app with your details addressed to ${email}. This site has no enquiry database. You decide whether to send the draft. Sent messages reach our sales inbox so the team can respond or arrange your visit. Contact us at the same address for questions or removal requests.</p><h2>Browser storage</h2><p>Saved projects and comparison choices stay in local storage on your device. Remove items on the site or clear site data to delete them. Search filters and selected project names can appear in your browser history.</p><h2>External services</h2><p>Google Fonts and the embedded YouTube player can receive network and device information when a page loads. Opening directions and social links takes you to Google Maps or Instagram. Their privacy policies apply on those services.</p></div>`)
}
for(const p of ps){
 names[detail(p)]=p.name+' in '+p.locality
 pages[detail(p)]=detailPage(p)
}
fs.writeFileSync('./assets/mark.svg',mark)
for(const [path,body] of Object.entries(pages)){
 const base=path?'../'.repeat(path.split('/').length):'./'
 const p=ps.find(x=>detail(x)===path)
 const title=path?names[path]+' | Creators Home':'Creators Home | Property advisory in Greater Noida West'
 const desc=p?p.config+' · '+p.area+' · '+p.price+' · Demo listing.':names[path]+' at Creators Home. Local property advisory for families and investors in Greater Noida West, Noida and Delhi NCR.'
 const img=p?.slug||({gallery:'team-3',founder:'tarun-singh',about:'lobby',process:'plans','buyers-guide':'living'}[path]||'hero')
 const html=`<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}"><meta name="theme-color" content="#0b1b31">
<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${process.env.SITE_URL?.replace(/\/?$/,'/')||base}${item(img).source}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}assets/mark.svg">${path?'':'<link rel="preconnect" href="https://www.youtube.com"><link rel="preconnect" href="https://i.ytimg.com"><link rel="preload" as="image" href="./assets/hero.webp"><script async src="https://www.youtube.com/iframe_api"></script>'}
<link rel="stylesheet" href="${base}style.css"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap" media="print" onload="this.media='all'">
<script type="module" src="${base}app.js"></script></head>
<body data-root="${base}" class="${path?'inside':'home'}">${intro}${header}<main id="main">${body}</main>${footer}</body></html>`
 fs.mkdirSync('./'+path,{recursive:true})
 fs.writeFileSync('./'+path+'/index.html',html.replaceAll('__ROOT__',base))
}
console.log(Object.keys(pages).length+' pages generated')

