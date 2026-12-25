import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {order} from './brands.ts'
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox']})
try{
const p=await b.newPage()
await p.goto((process.env.TEST_URL||'http://localhost:3000')+'/about/')
await p.evaluate(names=>{
 document.querySelector('.brand-window')?.remove()
 const imgs=names.map((_,i)=>'<img width="'+(50+i*5)+'" height="55" style="--size:1" src="/flowers.webp" alt="Test '+i+'">').join('')
 document.querySelector('.brand-history').insertAdjacentHTML('beforeend','<div class="brand-window" tabindex="0"><div class="brand-track" style="--cycle:40s"><div>'+imgs+'</div><div aria-hidden="true">'+imgs+'</div></div></div>')
},order)
const w=p.locator('.brand-window'),t=p.locator('.brand-track')
for(const [width,h,g] of [[1440,55,70],[768,45,50],[375,35,35]]){
 await p.setViewportSize({width,height:900})
 await p.emulateMedia({reducedMotion:'no-preference'})
 await w.hover()
 const state=()=>t.evaluate(e=>getComputedStyle(e).animationPlayState)
 assert.equal(await state(),'paused')
 assert.equal(await t.evaluate(e=>getComputedStyle(e).animationDuration),'40s')
 assert.equal(await t.evaluate(e=>e.offsetWidth),2*await t.evaluate(e=>e.firstElementChild.offsetWidth))
 assert.equal(await t.evaluate(e=>getComputedStyle(e.firstElementChild).gap),g+'px')
 assert.equal((await t.locator('img').first().boundingBox()).height,h)
 await p.mouse.move(0,0);await w.focus();assert.equal(await state(),'paused')
 await p.keyboard.press('Tab');assert.equal(await state(),'running')
 await p.emulateMedia({reducedMotion:'reduce'})
 assert.equal(await t.locator('img:visible').count(),24)
 assert(await w.evaluate(e=>e.scrollWidth<=e.clientWidth))
 assert.equal(await t.evaluate(e=>e.getAnimations().length),0)
 console.log(width,'marquee passed')
}
}finally{await b.close()}
