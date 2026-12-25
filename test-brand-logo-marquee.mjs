import {chromium} from 'playwright'
import sharp from 'sharp'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {BrandLogoMarquee} from './components/BrandLogoMarquee.ts'
const real=await BrandLogoMarquee()
assert(!real.includes('<img'))
const cwd=process.cwd()
const fixture=fs.mkdtempSync('/workspace/brand-review/fixture-')
fs.mkdirSync(fixture+'/public/brands',{recursive:true})
await sharp({create:{width:160,height:48,channels:4,background:'#343636'}}).png().toFile(fixture+'/public/brands/test.png')
fs.writeFileSync(fixture+'/brand-manifest.json',JSON.stringify(Array.from({length:24},(_,i)=>({id:'test-'+i,name:'Test fixture '+i,logo:'/brands/test.png',source:'https://example.org',verified:true,approvedForUse:true,visualReview:'passed'}))))
process.chdir(fixture)
let html=await BrandLogoMarquee()
process.chdir(cwd)
html=html.replaceAll('src="/brands/test.png"','src="data:image/png;base64,'+fs.readFileSync(fixture+'/public/brands/test.png').toString('base64')+'"')
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']})
try{
const page=await browser.newPage()
for(const [width,slotW,slotH,maxW,maxH] of [[1440,180,75,150,48],[1024,150,65,125,42],[390,125,55,105,34]]){
 await page.setViewportSize({width,height:900})
 await page.emulateMedia({reducedMotion:'no-preference'})
 await page.setContent('<!doctype html><html><style>*{box-sizing:border-box}body{margin:0}</style>'+html)
 const slot=page.locator('.logo-slot').first(),track=page.locator('.logo-track')
 const rect=await slot.boundingBox()
 assert(Math.abs(rect.width-slotW)<.1);assert(Math.abs(rect.height-slotH)<.1)
 const image=await slot.locator('img').boundingBox()
 assert(image.width<=maxW+.1&&image.height<=maxH+.1)
 assert.equal(await page.locator('.logo-sequence').count(),2)
 assert.equal(await track.evaluate(e=>e.offsetWidth),2*await page.locator('.logo-sequence').first().evaluate(e=>e.offsetWidth))
 await page.locator('.logo-viewport').hover()
 assert.equal(await track.evaluate(e=>getComputedStyle(e).animationPlayState),'paused')
 await page.mouse.move(1,1);await page.locator('.logo-viewport').focus()
 assert.equal(await track.evaluate(e=>getComputedStyle(e).animationPlayState),'paused')
 await page.locator('.logo-viewport').blur()
 assert.equal(await track.evaluate(e=>getComputedStyle(e).animationPlayState),'running')
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await page.emulateMedia({reducedMotion:'reduce'})
 assert.equal(await track.evaluate(e=>e.getAnimations().length),0)
 assert.equal(await page.locator('.logo-slot:visible').count(),24)
 assert.equal(await page.locator('.logo-viewport').evaluate(e=>getComputedStyle(e).overflowX),'auto')
 console.log(width,'slots, loop, pause, focus and reduced motion passed')
}
await page.goto(process.env.TEST_URL||'http://localhost:3000/about/')
await page.evaluate(()=>document.fonts.ready)
for(const width of [1440,390]){
 await page.setViewportSize({width,height:900})
 assert.equal(await page.locator('.brand-marquee-section').count(),0)
 assert.equal(await page.locator('.brand-marquee-section img').count(),0)
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await page.screenshot({path:'/workspace/brand-review/About-'+width+'.jpg',fullPage:true})
}
}finally{await browser.close()}
