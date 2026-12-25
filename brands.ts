import sharp from 'sharp'
import {existsSync,copyFileSync,mkdirSync} from 'node:fs'
export const order=[
  "Creed",
  "Ex Nihilo",
  "Nishane",
  "Escentric Molecules",
  "Tiziana Terenzi",
  "Matiere Premiere",
  "Etat Libre d'Orange",
  "Montale",
  "Atelier Des Ors",
  "Mancera",
  "Goldfield & Banks",
  "Nicolaï",
  "V Canto",
  "Une Nuit Nomade",
  "Culti Milano",
  "Beaufort London",
  "Maison 21G",
  "Miya Shinma",
  "Maison Incens",
  "Parfumerie Particulière",
  "Calé",
  "LITTLE B",
  "Sephora",
  "Experimental Perfume Club"
]
const files:Record<string,string>={
  "Creed":"creed",
  "Ex Nihilo":"ex-nihilo",
  "Nishane":"nishane",
  "Escentric Molecules":"escentric-molecules",
  "Tiziana Terenzi":"tiziana-terenzi",
  "Matiere Premiere":"matiere-premiere",
  "Etat Libre d'Orange":"etat-libre-d-orange",
  "Montale":"montale",
  "Atelier Des Ors":"atelier-des-ors",
  "Mancera":"mancera",
  "Goldfield & Banks":"goldfield-banks",
  "Nicolaï":"nicolai",
  "V Canto":"v-canto",
  "Une Nuit Nomade":"une-nuit-nomade",
  "Culti Milano":"culti-milano",
  "Beaufort London":"beaufort-london",
  "Maison 21G":"maison-21g",
  "Miya Shinma":"miya-shinma",
  "Maison Incens":"maison-incens",
  "Parfumerie Particulière":"parfumerie-particuliere",
  "Calé":"cale",
  "LITTLE B":"little-b",
  "Sephora":"sephora",
  "Experimental Perfume Club":"experimental-perfume-club",
}
export async function marquee(){
 const items=await Promise.all(order.map(async name=>{
  const file=['svg','png'].map(ext=>files[name]+'.'+ext).find(f=>existsSync('public/brands/'+f))
  if(!file)return ''
  const scale=1
  if(!/^[a-z0-9-]+\.(svg|png)$/.test(file))throw Error(name)
  const src='public/brands/'+file
  const {width,height}=await sharp(src).metadata()
  if(!width||!height)throw Error('Missing logo dimensions for '+name)
  mkdirSync('dist/brands',{recursive:true})
  copyFileSync(src,'dist/brands/'+file)
  return `<img src="/brands/${file}" width="${width}" height="${height}" style="--size:${scale}" alt="${name.replaceAll('&','&amp;')}">`
 }))
 const marks=items.filter(Boolean)
 if(!marks.length)return ''
 const sequence=marks.join('')
 return `<div class="brand-window" tabindex="0" role="group" aria-label="Selected brand logos">
 <div class="brand-track" style="--cycle:40s"><div>${sequence}</div><div aria-hidden="true">${sequence}</div></div></div>`
}
