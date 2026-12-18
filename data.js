// Client-supplied facts. Set both delivered fields only after confirmation.
export const company = {
  founder:'Mr. Tarun Singh', role:'Founder & Chairman, Creators Home',
  founderYears:'20+', founderReviews:'500+', founderSales:590, founderAward:'Trusted Property Dealer Award', teamYears:'15+', families:'5,000+', deliveredCount:null, deliveredRole:'',
  google:{rating:'5.0', count:44},
  phone:'+91 92112 99677', email:'sales@creatorshome.in',
  office:'Plot No 9/C, Greater Noida W Rd, Tech Zone IV, Amrapali Dream Valley, Greater Noida, Uttar Pradesh 201318',
  code:'HFR2+45 Greater Noida, Uttar Pradesh', maps:'https://maps.app.goo.gl/LF6uFNKP6SDg997TA',
  instagram:'https://www.instagram.com/creatorshome.in/',
  mission:'Our mission is to simplify the process and turn your vision of a dream home or investment into reality with efficiency, quality, and peace of mind.',
  biography:'Mr. Tarun Singh brings more than two decades of real estate experience to Creators Home. His approach begins with a straightforward question: what does this buyer need the property to do for them? For a family, that may mean a workable commute and a realistic possession date. For an investor, it may mean understanding costs and the time they expect to hold the property. That conversation shapes the shortlist and the guidance that follows.'
}
export const reviews = [
  ['Atul Srivastava','I truly appreciate their transparent approach and reliable service.'],
  ['Rani Gupta','They provided excellent support with documentation and kept me informed at every step.'],
  ['Naveen Property House','What impressed me most was their attention to detail and genuine care for their clients.']
]
export const launch='New launch', ready='Ready to move', building='Under construction'
// Prices in lakh, areas in sq ft except for plots (sq yd). Keep slug stable.
export const projects = [
 ['the-neem-court','The Neem Court','Tech Zone IV','Apartment',[2,3],[815,1115],[98,130],launch,'Dec 2029','Compare the two layouts room by room. In the larger home, check how much of the extra 300 sq ft reaches the bedrooms and living area.'],
 ['aster-walk','Aster Walk','Sector 1','Apartment',[2,3],[785,1020],[88,118],launch,'Jun 2029','Take the measurements of your dining table and sofa to the layout review. Check the walking space left when both are in place.'],
 ['garden-arc','Garden Arc','Sector 10','Apartment',[3,4],[1245,1635],[158,214],launch,'Mar 2030','Consider whether the fourth room will work as a bedroom or study. Ask for the window position and usable wall lengths.'],
 ['lakefold-residences','Lakefold Residences','Sector 150, Noida','Apartment',[3,4],[1380,1820],[210,295],launch,'Sep 2030','Try your regular commute from Sector 150 at the time you normally travel. Compare that journey with one from Greater Noida West.'],
 ['juniper-floors','Juniper Floors','Sector 1','Builder floor',[3],[995],[126],ready,'Floor 2 of 4','Check access to the second floor, parking allocation and who maintains spaces shared between the four floors.'],
 ['willow-square','Willow Square','Sector 16C','Apartment',[2,3],[760,1055],[82,114],ready,'','Visit both sizes on the same day. Bring a tape measure and check space beside the beds and around the wardrobes.'],
 ['amber-verandah','Amber Verandah','Sector 16B','Apartment',[3],[1160],[142],ready,'Floor 5 of 19','Walk from the entrance to the lift at a busy time. Check daylight in each bedroom on the fifth floor.'],
 ['olive-terraces','Olive Terraces','Tech Zone IV','Apartment',[3],[1280],[165],building,'Oct 2028','Request the current construction milestones and payment schedule together. Mark the dates when your rent and loan payments may overlap.'],
 ['the-orchard-lane','The Orchard Lane','Sector 10','Villa',[4],[2100],[325],ready,'2 levels','Walk the route between the bedrooms, kitchen and entrance. Check which daily activities can stay on one level.'],
 ['grove-parcels','Grove Parcels','Sector 16B','Plot',[],[120,180],[108,162],'Residential land','','Compare the frontage and depth of each parcel. Ask for the boundaries, approach road and permitted use in writing before planning a house.'],
 ['atrium-row','Atrium Row','Tech Zone IV','Retail shop',[],[425],[92],ready,'Ground floor','Check how the shopfront looks from the main approach. Ask about signage, loading access and the permitted retail uses.'],
 ['northlight-offices','Northlight Offices','Sector 16C','Office',[],[680],[79],building,'May 2028','Allow space for circulation and meeting rooms before counting desks. Ask for the handover condition, floor allocation and fit-out costs.']
].map(([slug,name,locality,type,bhk,areas,prices,stage,note,tip])=>{
  const plot=type==='Plot', unit=plot?'sq yd plot area':'sq ft carpet'
  const priceLabel=x=> x<100?'₹'+x+' L':'₹'+(x/100).toFixed(2)+' Cr'
  const config=bhk.length ? bhk.join(' & ')+' BHK '+(type==='Apartment'?'apartments':type.toLowerCase()) : plot?'Residential plots':type
  return {slug,name,locality,type,bhk,areas,prices,stage,note,tip,unit,config,
    city:locality.endsWith('Noida')?'Noida':'Greater Noida West',
    area:areas.map(a=>a.toLocaleString('en-IN')).join(plot?' or ':'–')+' '+unit,
    price:prices.map(priceLabel).join('–'),
    timing:stage+(note?' · '+note:''),
    developer:'CH Demo Developments'}
})
export const localities=[...new Set(projects.map(p=>p.locality))]

const captions=[
 'The garden courtyard at The Neem Court','Tree-lined approach to Aster Walk','Curved balconies at Garden Arc','Lakefold Residences across the water',
 'Street view of Juniper Floors','The pool at Willow Square','Balconies at Amber Verandah','Planted terraces at Olive Terraces',
 'Two-storey villa at The Orchard Lane','Residential plots at Grove Parcels','Ground-floor storefront at Atrium Row','Glazed entrance at Northlight Offices',
 'An advisory desk overlooking the city','Natural light in an apartment living room','Working through a floor plan','A residential lobby opening onto a courtyard','Noida apartment towers at dusk'
]
// Original generated illustrations, replaceable with approved photographs.
export const media=captions.map((caption,i)=>{
 const project=projects[i]?.slug, id=project||['founder','living','plans','lobby','hero'][i-12]
 const source='assets/'+id+'.webp'
 return {id,project,source,thumbnail:'assets/'+id+'-sm.webp',type:'photo',alt:caption,caption,order:i+1,
   focal:id==='hero'?'68% center':'center',status:'Illustrative',ratio:id==='hero'?'16/9':'3/2'}
})
media.push({id:'film',type:'video',source:'https://www.youtube.com/watch?v=yNutNcDLAt0',thumbnail:'assets/hero.webp',alt:'Play the supplied architectural film',caption:'Illustrative footage · Visakhapatnam',order:0,ratio:'16/9',status:'Client supplied'})
;[['reel/DWakUbPAGi_/','27 March 2026','video'],['reel/DWTGObnCRbc/','25 March 2026','video'],['p/DWNrrGiDJYF/','22 March 2026','photo']].forEach(([path,date,type],i)=>{
 const caption='View the '+date+' '+(type==='video'?'reel':'photo')+' on Instagram'
 media.push({id:'social'+i,type,source:company.instagram+path,thumbnail:null,alt:caption,caption,order:20+i,ratio:type==='video'?'9/16':'4/5',status:'Instagram'})
})
media.push({id:'tarun-singh',type:'portrait',source:'assets/tarun-singh.webp',thumbnail:null,
  alt:company.founder+', '+company.role,caption:company.founder,order:25,
  focal:'50% 0%',width:1199,height:1312,ratio:'1199/1312',status:'Owner supplied'})
// Team photographs supplied by Creators Home, in gallery order.
;[
 [3,1475,1066,'Team recognition on stage','Seven people on stage with a framed team achievement certificate'],
 [1,1501,1048,'At a Creators Home event','Three people in front of a Creators event backdrop'],
 [2,1301,1209,'A shared achievement','Two people holding a framed certificate of team achievement'],
 [4,1763,892,'The team with the trophy','Nine people posing together on stage with a trophy']
].forEach(([n,width,height,caption,alt],i)=>media.push({
 id:'team-'+n, group:'team', type:'photo', source:'assets/team-'+n+'.webp', thumbnail:null,
 width,height,caption,alt,order:i-4,focal:'center',ratio:width+'/'+height,status:'Creators Home'
}))
media.sort((a,b)=>a.order-b.order)
export const item=id=>media.find(m=>m.id===id)
export const film=item('film'), filmId=new URL(film.source).searchParams.get('v')
export const chapters=[
 ['plans','Understanding the brief','We start with a monthly payment you can manage and a date you need to move by. If a lease ends in June, we mark which options would need a rental extension.'],
 ['living','Walking the property','We bring the same checklist to each visit. For example, we compare 995 and 1,115 sq ft of carpet area against the space you need for a study and storage.'],
 ['lobby','Reviewing the decision','We put the quotes side by side and list missing charges, such as parking or maintenance deposits. You can see which figures still need written confirmation.']
]
export const steps=[
 ['Your brief','Share your budget, regular journeys and ideal move-in month. We turn these into a list of essentials and preferences you can change.'],
 ['A manageable shortlist','See comparable options with the location, price range, area basis and expected possession together. We flag where a compromise would be needed.'],
 ['A planned site visit','Agree on a route and a time with the advisor. Take a checklist for access, daylight, storage, parking and the difference between a sample flat and the offered unit.'],
 ['The full cost','Receive a side-by-side working sheet for the base price, additional charges and instalment dates. Anything missing stays marked for a written quote.'],
 ['Documentation support','Get a list of records to request from the seller and open questions to take to your independent legal advisor. We coordinate follow-ups for missing copies.'],
 ['Possession coordination','We help arrange the handover discussion. Take a record of snag items, keys, meter readings, pending payments and the people responsible for follow-up.']
]
export const faq=[
 ['Which areas do you cover?','Our office is in Tech Zone IV, Greater Noida West, also called Noida Extension. We also advise on Noida and the wider Delhi NCR market. Sector 150 is in Noida.'],
 ['How do I arrange a site visit?','Choose a project and a preferred date, then send the email draft or call us. Your advisor will confirm availability, the meeting point and the time. Demo listings illustrate the process. Ask us for available properties.'],
 ['How should I compare carpet area?','Use the same measurement basis for both homes. Check room dimensions against your own furniture and record balcony space separately. A plot measured in square yards describes land, not indoor space.'],
 ['What should a quote include?','Request the exact unit, base price, floor or location charges, parking, maintenance deposits, applicable taxes, registration costs and payment dates in writing. Mark anything that is still an estimate.'],
 ['How do I check the possession timeline?','Ask for the documented handover date, current progress and outstanding approvals. For a ready home, confirm when the keys will be available. Dates on this website are illustrative.'],
 ['Can you help with documentation?','We help list, collect and organise records, and follow up on unanswered questions. Engage an independent legal professional to review ownership and agreement terms.'],
 ['How is my EMI calculated?','The calculator uses the loan amount, a constant annual rate and the number of monthly payments. Interest is calculated on the remaining principal each month. Fees are excluded.'],
 ['Where is your office?','Find us at '+company.office+'. Use Get Directions in the contact section, or search Google Maps with the Plus Code '+company.code+'.'],
 ['Is there a brokerage or advisory fee?','Before proceeding, ask your advisor for a written breakdown of any brokerage, advisory fee, applicable taxes and payment terms for your transaction.']
]
