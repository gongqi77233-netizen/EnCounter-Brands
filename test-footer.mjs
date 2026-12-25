import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox']})
try{
 const page=await browser.newPage()
 const base=process.env.TEST_URL||'http://localhost:3051'
 for(const [width,height] of [[1894,909],[1894,1600],[390,844]]){
  await page.setViewportSize({width,height})
  for(const route of ['','services/','services/consulting/','services/distribution/','services/retail/','about/','contact/']){
   await page.goto(base+'/'+route)
   await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(async img=>{img.loading='eager';await img.decode()}))})
   await page.waitForFunction(()=>parseInt(document.documentElement.style.getPropertyValue('--viewport-height'))===innerHeight)
   const metrics=await page.evaluate(()=>({gap:document.documentElement.scrollHeight-document.querySelector('footer').getBoundingClientRect().bottom-scrollY,overscroll:getComputedStyle(document.documentElement).overscrollBehaviorY,layout:getComputedStyle(document.body).display,overflow:document.documentElement.scrollWidth>innerWidth}))
   assert(Math.abs(metrics.gap)<1,JSON.stringify({route,...metrics}))
   assert.equal(metrics.layout,'grid');assert.equal(metrics.overscroll,'none');assert(!metrics.overflow)
   await page.evaluate(()=>{document.documentElement.style.scrollBehavior='auto';scrollTo(0,document.documentElement.scrollHeight)})
   assert(Math.abs(await page.locator('footer').evaluate(e=>e.getBoundingClientRect().bottom-innerHeight))<1)
  }
  console.log(width,height,'all page endings verified')
 }
 await page.setViewportSize({width:1894,height:1200})
 await page.waitForFunction(()=>parseInt(document.documentElement.style.getPropertyValue('--viewport-height'))===1200)
 assert(Math.abs(await page.evaluate(()=>document.documentElement.scrollHeight-document.querySelector('footer').getBoundingClientRect().bottom-scrollY))<1)
 console.log('Window resize verified')
}finally{await browser.close()}
