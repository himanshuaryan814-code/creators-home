import assert from 'node:assert/strict'
import fs from 'node:fs'
import { projects, media, filmId, ready, launch, localities } from './data.js'
import { payment } from './ui.js'
assert.equal(projects.length,12)
assert.equal(new Set(projects.map(p=>p.slug)).size,12)
assert.equal(projects.filter(p=>p.stage===ready).length,5)
assert.equal(projects.filter(p=>p.stage===launch).length,4)
assert.equal(localities.length,6)
assert.deepEqual(projects.filter(p=>p.locality==='Tech Zone IV').map(p=>p.name),['The Neem Court','Olive Terraces','Atrium Row'])
assert.equal(filmId,'yNutNcDLAt0')
assert.equal(Math.round(payment(5000000,8.5,20)[0]),43391)
assert.deepEqual(payment(5000000,0,20),[5000000/240,5000000,0,5000000])
assert.equal(payment(5000000,8,0),null)
for(const p of projects)assert.ok(fs.existsSync('properties/'+p.slug+'/index.html'))
for(const m of media)for(const file of [m.source,m.thumbnail])if(file&&!file.startsWith('https:'))assert.ok(fs.existsSync(file),file)
const files=fs.readdirSync('.',{recursive:true}).filter(p=>p.endsWith('index.html')&&!p.includes('.git/'))
assert.equal(files.length,31)
const titles=new Set()
for(const file of files){
 const html=fs.readFileSync(file,'utf8')
 assert.equal((html.match(/<h1>/g)||[]).length,1,file)
 titles.add(html.match(/<title>(.+?)<\/title>/)[1])
 for(const [,href] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(/^(https?:|tel:|mailto:|#)/.test(href))continue
  const target=new URL(href,new URL(file,'https://example.org/demo/'))
  assert.ok(target.pathname.startsWith('/demo/'),href)
  const local=target.pathname.slice(6)+(target.pathname.endsWith('/')?'index.html':'')
  assert.ok(fs.existsSync(local),file+' -> '+local)
 }
}
assert.equal(titles.size,31)
console.log('Passed page, link, catalogue, media and EMI checks.')
