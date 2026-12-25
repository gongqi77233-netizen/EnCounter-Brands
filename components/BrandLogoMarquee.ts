import {readFileSync,existsSync,mkdirSync,copyFileSync} from 'node:fs'
import sharp from 'sharp'
export type BrandAsset={id:string,name:string,logo:string,source:string,verified:boolean,approvedForUse:boolean,visualReview:string,scale?:number}
const escape=(value:string)=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
export async function BrandLogoMarquee(){
 const brands:BrandAsset[]=JSON.parse(readFileSync('brand-manifest.json','utf8'))
 const marks:string[]=[]
 for(const brand of brands){
  if(!brand.verified||!brand.approvedForUse||brand.visualReview!=='passed'||!brand.source)continue
  if(!/^\/brands\/[a-z0-9-]+\.(svg|png)$/.test(brand.logo)||!existsSync('public'+brand.logo))continue
  const metadata=await sharp('public'+brand.logo).metadata()
  if(!metadata.width||!metadata.height)continue
  mkdirSync('dist/brands',{recursive:true})
  copyFileSync('public'+brand.logo,'dist'+brand.logo)
  marks.push(`<span class="logo-slot"><img src="${brand.logo}" width="${metadata.width}" height="${metadata.height}" alt="${escape(brand.name)} logo" style="--logo-scale:${Math.min(1,Math.max(.5,brand.scale||1))}"></span>`)
 }
 const sequence=marks.join('')
 // 24 desktop slots travel at 127.2px/s. Match that speed on other viewports.
 const count=marks.length
 return `<section class="brand-marquee-section" aria-labelledby="brand-marquee-heading">
 <h2 id="brand-marquee-heading">Selected Brand Experience</h2>
 <p>Our team's collective experience spans brand development, marketing, creative projects, and retail, involving international and independent fragrance houses.</p>
 <p>Below is a selection of brands associated with our team's previous professional experience.</p>
 ${count?`<div class="logo-viewport" tabindex="0" role="group" aria-label="Selected brand logos. Focus to pause."><div class="logo-track" style="--desktop-cycle:${count*212/127.2}s;--tablet-cycle:${count*182/127.2}s;--mobile-cycle:${count*145/127.2}s"><div class="logo-sequence">${sequence}</div><div class="logo-sequence" aria-hidden="true" inert>${sequence}</div></div></div>`:''}
 <p class="logo-disclaimer">Selected experience from our team's previous roles and projects. Displayed brands do not necessarily represent current EnCounter clients or partners.</p>
 <style>
 .about .brand-marquee-section h2{font-size:30px;line-height:1.2;margin-bottom:24px}
 .about .brand-marquee-section p{font-size:16px;line-height:1.6}
 .about .brand-marquee-section .logo-disclaimer{font-size:12px;margin-top:24px}
 .brand-marquee-section .logo-viewport{overflow:hidden;margin-top:36px}
 .brand-marquee-section .logo-track,.brand-marquee-section .logo-sequence{display:flex;align-items:center;width:max-content}
 .brand-marquee-section .logo-sequence{gap:32px;padding-right:32px}
 .brand-marquee-section .logo-slot{width:180px;height:75px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
 .brand-marquee-section .logo-slot img{width:100%;height:100%;max-width:calc(150px * var(--logo-scale));max-height:calc(48px * var(--logo-scale));object-fit:contain}
 @keyframes logo-marquee{to{transform:translateX(-50%)}}
 @media(prefers-reduced-motion:no-preference){
 .brand-marquee-section .logo-track{animation:logo-marquee var(--desktop-cycle) linear infinite}
 .brand-marquee-section .logo-viewport:is(:hover,:focus-within) .logo-track{animation-play-state:paused}
 }
 @media(max-width:1024px){
 .brand-marquee-section .logo-slot{width:150px;height:65px}
 .brand-marquee-section .logo-slot img{max-width:calc(125px * var(--logo-scale));max-height:calc(42px * var(--logo-scale))}
 .brand-marquee-section .logo-track{animation-duration:var(--tablet-cycle)}
 }
 @media(max-width:767px){
 .about .brand-marquee-section h2{font-size:26px}
 .about .brand-marquee-section p{font-size:15px}
 .brand-marquee-section .logo-sequence{gap:20px;padding-right:20px}
 .brand-marquee-section .logo-slot{width:125px;height:55px}
 .brand-marquee-section .logo-slot img{max-width:calc(105px * var(--logo-scale));max-height:calc(34px * var(--logo-scale))}
 .brand-marquee-section .logo-track{animation-duration:var(--mobile-cycle)}
 }
 @media(prefers-reduced-motion:reduce){
 .brand-marquee-section .logo-viewport{overflow-x:auto}
 .brand-marquee-section .logo-track{animation:none}
 .brand-marquee-section [aria-hidden=true]{display:none}
 }
 </style></section>`
}
