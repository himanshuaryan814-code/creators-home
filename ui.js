import {projects,media,item,company as c,film,chapters} from './data.js'
export const root=typeof document==='undefined'?'__ROOT__':document.body.dataset.root
export const url=path=>root+(path?path+'/':'')
export const find=slug=>projects.find(p=>p.slug===slug)
export const address=p=>p.city==='Noida'?p.locality:p.locality+', '+p.city
export const link=(path,label,cls='')=>`<a class="${cls}" href="${url(path)}">${label}</a>`
export const external=(href,label,cls='line')=>`<a class="${cls}" href="${href}" target="_blank" rel="noopener">${label}</a>`
const shapes={
 heart:'<path d="M12 21 3.7 12.7C-2.5 5.8 6.4-.6 12 6c5.6-6.6 14.5-.2 8.3 6.7Z"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M7 14h2m3 0h2m-7 3h2"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
 play:'<path d="M6 3 21 12 6 21Z" fill="currentColor" stroke="none"/>',
 pause:'<path stroke-width="3.5" d="M8 5v14m8-14v14"/>',
 close:'<path d="M5 5l14 14M5 19 19 5"/>',
 menu:'<path d="M2 6h20M2 12h20M2 18h20"/>',
 compare:'<rect x="2" y="4" width="8" height="16" rx="1"/><rect x="14" y="4" width="8" height="16" rx="1"/>',
 grid:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M5 16H3V3h12v2"/>',
 prev:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m10 5 7 7-7 7"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.4"/>'
}
export const icon=name=>`<svg class="icon ${name}" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none">${shapes[name]}</svg>`
export function photo(id,priority=false,sizes='(max-width: 700px) 100vw, 50vw'){
 const m=item(id),hero=id==='hero'
 return `<img src="${root+m.source}" ${m.thumbnail&&!hero?'srcset="'+root+m.thumbnail+' 440w, '+root+m.source+' '+(m.width||(hero?1672:760))+'w" sizes="'+sizes+'"':''} width="${m.width||(hero?1672:760)}" height="${m.height||(hero?941:504)}" style="object-position:${m.focal}" alt="${m.alt}" ${priority?'fetchpriority="high"':'loading="lazy"'}>`
}
export const visit=(p,cls='btn')=>`<a class="${cls}" href="${url('visit')}${p?'?project='+p.slug:''}">${icon('calendar')}Book a Site Visit</a>`
export const enquire=p=>`<a class="line" href="${url('contact')}?project=${p.slug}#enquire">Enquire</a>`
export const save=p=>`<button class="save" data-save="${p.slug}" aria-pressed="false" aria-label="Save ${p.name}">${icon('heart')}</button>`
export const demo='<span class="demo">Demo listing</span>'
export const compare=p=>`<button class="com" data-compare="${p.slug}" aria-pressed="false">${icon('compare')}<span>Compare</span></button>`
export const detail=p=>'properties/'+p.slug
export const price=p=>`<strong class="price">${p.price}</strong>`
export const imageCard=p=>`<div class="imagecard">${link(detail(p),photo(p.slug),'zoom')}${demo}${save(p)}</div>`
export const card=(p,saved=false)=>`<article class="card">
 ${imageCard(p)}
 <p class="place">${icon('pin')}${address(p)}</p>
 <h3>${link(detail(p),p.name)}</h3>
 <p>${p.config}<br>${p.area}</p>
 <p class="muted">${p.timing}</p>
 <div class="cost">${price(p)}${compare(p)}</div>
 ${saved?`<div class="row">${enquire(p)}<button class="line" data-remove="${p.slug}">Remove</button></div>`:''}
</article>`
export const cards=(ps,saved=false)=>ps.map(p=>card(p,saved)).join('')
export const all=()=>link('properties',icon('grid')+'View all '+projects.length+' projects','btn outline')
export const prevnext=()=>`<div class="row turns"><button data-dir="-1">${icon('prev')} Previous</button><button data-dir="1">Next ${icon('next')}</button></div>`
export const chapter=i=>`<div class="chapter-image">${photo(chapters[i][0])}</div><div><p class="kicker">Advisory in practice</p><h3>${chapters[i][1]}</h3><p>${chapters[i][2]}</p></div>`
export const money=n=>'₹'+Math.round(n).toLocaleString('en-IN')
export function payment(P,rate,years){
 const r=rate/1200,n=years*12
 if(!(P>0 && rate>=0 && years>0 && Number.isInteger(n)))return null
 const emi=r?P*r/(-Math.expm1(-n*Math.log1p(r))):P/n
 return [emi,P,r?emi*n-P:0,r?emi*n:P]
}
export const watch=`<button class="watch" data-watch><span>${icon('play')}</span>Watch the film</button>`
export const caption=m=>m.group==="team"?m.caption:`${m.caption} · ${m.status}`
export const thumb=(m,priority=false)=>`<button class="thumb" data-photo="${m.id}">${photo(m.id,priority)}<span>${caption(m)}</span></button>`
export const gridNote=`<span class="note">${icon('info')}Illustrative projects and prices for demonstration</span>`
export const empty=(h,text,action=all())=>`<div class="empty"><h2>${h}</h2><p>${text}</p>${action}</div>`
export const tel=`<a href="tel:${c.phone.replaceAll(' ','')}">${c.phone}</a>`
export const email=`<a href="mailto:${c.email}">${c.email}</a>`

