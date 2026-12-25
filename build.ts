import {createHash} from 'node:crypto'
import {readFileSync as readAsset} from 'node:fs'
import {mkdirSync,writeFileSync,cpSync,rmSync} from 'node:fs'
import {services} from './services.ts'
import {themes,palette} from './themes.ts'
const assetVersions=Object.fromEntries(['style.css','about.css','app.js'].map(file=>[file,createHash('sha256').update(readAsset('assets/'+file)).digest('hex').slice(0,12)]))
const recipient='encounterbrands@gmail.com'
const origin=new URL(process.env.SITE_URL||'http://localhost:3000').origin
const urls:string[]=[]
const descriptions:Record<string,string>={
 home:'EnCounter helps fragrance brands enter new markets across the UK, Europe and Asia through consulting, brand representation and retail &amp; market development.',
 services:'Explore market research, distribution planning and retail development for independent fragrance brands.',
 consulting:'Identify fragrance market opportunities and understand local customers before entering a new market.',
 distribution:'Explore brand representation and develop retail relationships for your fragrance brand.',
 retail:'Develop retail opportunities, buyer relationships and commercial partnerships across the UK and beyond.',
 about:'Meet EnCounter, a UK-based fragrance consultancy with experience across the UK, Europe and Asia.',
 contact:'Discuss your fragrance brand’s consulting, brand representation or retail and market development needs with EnCounter.'
}
const alt=['Amber perfume in a clear glass bottle framed by pink lilies','A drop of golden oil suspended above a glass dish','Perfume bottles on sunlit terracotta plinths']
const img=(i:number)=>`<img src="/${i}.webp" alt="${alt[i]}">`
const arrow=`<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>`
const link=(text:string,url='/contact')=>`<a class="pill" href="${url}">${text}${arrow}</a>`
const logo='<a class="logo" href="/">EnCounter</a>'
const nav=['Services','About','Contact']
const tokens=Object.entries(palette).map(([name,value])=>'--'+name+':'+value).join(';')
const vars=(key:string)=>'--bg:'+themes[key]
const slides=[
 ['boutique','Pink peonies in a blue and white vase beside fragrances on a boutique counter'],
 ['atelier','Scent strips and sample bottles at a perfumer’s workbench'],
 ['flowers','Yellow blossoms falling from an open hand']
]
function page(path:string,title:string,body:string,cta='Let’s build your next market.'){
 const key=path.split('/').pop()||'home'
 const url=origin+path+(path==='/'?'':'/')
 urls.push(url)
 const desc=descriptions[key]
 const photo=services.some(s=>s.slug===key)?key:key==='about'?'perfume-shelves':'boutique'
 const dir='dist'+path
 mkdirSync(dir,{recursive:true})
 writeFileSync(dir+'/index.html',`<!doctype html><html lang="en-GB" style="${tokens};${vars(key)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} — EnCounter</title>
 <meta name="description" content="${desc}">
 <meta property="og:type" content="website"><meta property="og:title" content="${title} — EnCounter">
 <meta property="og:description" content="${desc}"><meta name="twitter:card" content="summary_large_image">
 ${process.env.SITE_URL?`<link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}/${photo}.webp">`:''}
 <link rel="stylesheet" href="/style.css?v=${assetVersions['style.css']}"><link rel="stylesheet" href="/about.css?v=${assetVersions['about.css']}"><script defer src="/app.js?v=${assetVersions['app.js']}"></script></head><body class="${key}">
 <a class="skip" href="#main">Skip to content</a><header>${logo}<button id="menu" aria-expanded="false" aria-controls="nav" aria-label="Open navigation">Menu +</button><nav id="nav" aria-label="Main navigation">${nav.map(n=>`<a href="/${n.toLowerCase()}" ${path.startsWith('/'+n.toLowerCase())?'aria-current="true"':''}>${n}${n==='Contact'?arrow:''}</a>`).join('')}</nav></header>
 <main id="main" tabindex="-1">${body}</main>
 <footer>${key==='contact'||key==='about'?'':`<section><h2>${cta}</h2>${link('Contact')}</section>`}<div class="end">${logo}<span>Independent fragrance consultancy across Asia, the UK and Europe.</span><span>© ${new Date().getFullYear()} EnCounter</span></div></footer></body></html>`)
}
rmSync('dist/experience',{recursive:true,force:true})
cpSync('assets','dist',{recursive:true})
const label=(s:string)=>`<div class="label">${s}</div>`
const serviceImage=(s:typeof services[number])=>`<img src="/${s.slug}.webp" alt="${s.photoAlt}">`
const chapters=(large=false)=>services.map((s,i)=>`<a class="chapter" style="${vars(s.slug)}" href="/services/${s.slug}"><div><h2>${s.name}</h2>${large?`<p>${s.summary}</p>`:''}</div>${large?serviceImage(s):''}${arrow}</a>`).join('')
page('/','Independent fragrance market development',`<section class="hero"><div>${label('Independent fragrance market development')}<h1>Connecting<br>Brands, Markets<br>and <em>People.</em></h1><p>Specialist strategy, retail partnerships and brand experiences between Asia, the UK and Europe.</p>${link('Explore services','#services')}</div>
<figure><div class="slides">${slides.map(([file,a],i)=>`<img src="/${file}.webp"  alt="${a}" ${i?'hidden':''}>`).join('')}</div><figcaption><span class="sr-only" aria-live="polite">Pink peonies in a blue and white vase beside fragrances on a boutique counter</span><i></i><button aria-label="Previous image">${arrow}</button><button aria-label="Next image">${arrow}</button></figcaption></figure></section>
<section id="services">${label('Our services')}<h2>EnCounter helps fragrance brands navigate new markets, build meaningful retail relationships and connect with consumers through considered local activation.</h2>${chapters()}</section>
<section class="split perspective"><img src="/perspective.webp" alt="Coffee and water glasses on a sunlit wooden table beneath green foliage"><div>${label('Our perspective')}<h2>From the buying desk to the shop floor.</h2><p>Our team combines commercial experience in fragrance buying and market development with a creative eye for how people discover scent in store.</p>${link('About us','/about')}</div></section>`)
const intro=(name:string,title:string,desc='')=>`<section class="intro">${label(name)}<h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</section>`
page('/services','Services',intro('Services','From market understanding to lasting connections.')+chapters(true))
services.forEach((s,i)=>page('/services/'+s.slug,s.name,`<div class="split feature">${intro(s.name,s.hero,s.intro)}${serviceImage(s)}</div><section>${s.topics.map(([name,text],j)=>`<article><h2>${name}</h2><p>${text}</p></article>`).join('')}${s.note?`<p class="note">${s.note}</p>`:''}${link('All services','/services')}</section>`,s.cta))
page('/about','About',`
<section class="studio">
<div class="story"><img src="/perfume-shelves.webp" width="1086" height="1448" alt="Glass perfume bottles arranged on backlit shelves in a wooden cabinet"><div><h1>About EnCounter</h1>
<p><span class="story-brand">EnCounter</span> is a UK-based fragrance consultancy bringing together over a decade of combined industry experience across the UK, Europe and Asia.</p>
<p>We work with fragrance brands to identify market opportunities, develop a deeper understanding of consumers, and create meaningful retail and brand experiences that support sustainable, long-term growth.</p>
<p>Through our expertise in consulting, brand representation and retail &amp; market development, we connect brands with new markets while navigating the cultural and commercial complexities of the international fragrance industry.</p></div></div></section>
<section class="story-row"><h2>Our Approach</h2>
<div><p>Our approach combines market insight, commercial expertise and creative thinking.</p>
<p>We believe that successful brand development requires more than market access. It requires an understanding of local cultures, consumer behaviours and the evolving relationship between brands and their audiences.</p>
<p>By bringing together strategic thinking and practical industry experience, we help fragrance brands develop considered, relevant and commercially sustainable approaches to growth.</p></div></section>
`)
page('/contact','Contact',`<div class="split">${intro('Contact','Start a conversation.','Tell us about your brand, your market and what comes next.')}<form data-to="${recipient}" data-endpoint="/api/contact/"><label>Name<input name="name" maxlength="120" autocomplete="name" required pattern=".*\\S.*"></label><label>Email<input name="email" maxlength="254" type="email" autocomplete="email" required></label><label>Company (optional)<input name="company" maxlength="200" autocomplete="organization"></label><label>Subject / Service<select name="service" required><option value="">Select a service</option>${services.map(s=>`<option>${s.name}</option>`).join('')}<option>General enquiry</option></select></label><label>Message<textarea rows="4" name="message" maxlength="5000" required></textarea></label><p>Your enquiry will be sent to <a href="mailto:encounterbrands@gmail.com">encounterbrands@gmail.com</a>.</p><label class="contact-honeypot" aria-hidden="true">Leave this field blank<input name="website" tabindex="-1" autocomplete="off"></label><button class="pill" type="submit">Send enquiry ${arrow}</button><p class="form-status" role="status" aria-live="polite" tabindex="-1"></p></form></div>`)

writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'</urlset>')


// Add intrinsic image sizes and loading hints without changing the chosen crops.
const {default:sharp}=await import('sharp')
const {readdirSync,readFileSync}=await import('node:fs')
for(const file of readdirSync('dist',{recursive:true}).filter(f=>String(f).endsWith('.html'))){
 const target='dist/'+file
 let imageIndex=0
 let html=readFileSync(target,'utf8')
 const images=[...html.matchAll(/<img\b[^>]*>/g)]
 for(const [tag] of images){
  const src=tag.match(/src="([^"]+)"/)?.[1]
  if(!src?.startsWith('/'))continue
  const meta=await sharp('dist'+src).metadata()
  let enhanced=tag
  if(!/\bwidth=/.test(tag))enhanced=enhanced.replace('<img','<img width="'+meta.width+'" height="'+meta.height+'"')
  const first=imageIndex++===0
  enhanced=enhanced.replace('<img','<img decoding="async"'+(first?' fetchpriority="high"':' loading="lazy"'))
  html=html.replace(tag,enhanced)
 }
 writeFileSync(target,html)
}
