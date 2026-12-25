import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox']})
const p=await browser.newPage({reducedMotion:'reduce'})
await p.route('**/api/contact/',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({success:true})}))
for(const width of [1440,768,375]){
await p.setViewportSize({width,height:900})
for(const [i,path] of ['','services','services/consulting','services/distribution','services/retail','about','contact'].entries()){
assert((await p.goto((process.env.TEST_URL||'http://localhost:3000')+'/'+path)).ok())
await p.evaluate(()=>document.fonts.ready)
await p.evaluate(async()=>{await Promise.all([...document.images].map(async img=>{img.loading='eager';await img.decode()}))})
assert.equal(await p.locator('main').evaluate(e=>getComputedStyle(e).color),'rgb(52, 54, 54)')
if(path==='about'){
 assert.equal(await p.locator('main p').first().evaluate(e=>getComputedStyle(e).fontSize),width<=767?'15px':'16px')
 assert(await p.evaluate(()=>['EB Garamond','Courier Prime'].every(name=>[...document.fonts].some(f=>f.family.replaceAll('"','')===name&&f.status==='loaded'))))
}
if(width===1440){
 await p.mouse.move(1,1)
 for(const item of await p.locator("a:visible:not(.skip),button:visible,input:visible,select:visible,textarea:visible").all()){
  const background=()=>item.evaluate(el=>{
   const layer=getComputedStyle(el.closest('label')||el,'::before')
   return [layer.opacity,layer.backgroundColor,layer.filter,layer.borderRadius]
  })
  const initial=await background()
  await item.hover({timeout:3000})
  const [opacity,colour,blur,radius]=await background()
  assert.equal(opacity,"1",path)
  assert.equal(colour,"rgba(0, 0, 0, 0.07)")
  if(await item.evaluate(el=>el.matches(".pill,nav a:last-child,figcaption button"))){
   assert.equal(blur,"none")
   assert(await item.evaluate(el=>getComputedStyle(el,"::before").inset==="0px"&&getComputedStyle(el,"::before").borderRadius===getComputedStyle(el).borderRadius))
   if(i===2&&await item.innerText()==="All services")await item.screenshot({path:"/workspace/Button.png"})
  }else assert(blur==="none"&&radius!=="0px")
  if(i===5&&await item.evaluate(el=>el.matches("nav a[href='/services']")))await p.screenshot({path:"../About-hover.png",clip:{x:800,y:0,width:640,height:110}})
  if(!i&&await item.evaluate(el=>el.matches('nav a[href="/services"]')))await p.screenshot({path:'/workspace/Hover.png',clip:{x:0,y:0,width:1440,height:135}})
  await p.mouse.move(1,1)
  assert.deepEqual(await background(),initial)
 }
 await p.evaluate(()=>scrollTo(0,0))
}
if(width===1440)for(const url of await p.locator("a").evaluateAll(as=>as.map(a=>a.href).filter(url=>/^https?:/.test(url))))assert((await p.request.get(url)).ok(),url)
assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.images].every(i=>i.naturalWidth)),path+width)
await p.screenshot({path:'/tmp/p'+width+i+'.jpg',fullPage:true})
if(path==="about")assert.deepEqual(await p.locator('main h1, main h2').allTextContents(),['About EnCounter','Our Approach'])
if(!i){
for(const [direction,index] of [['Next',2],['Next',3],['Next',1],['Previous',3],['Next',1]]){
await p.click('[aria-label="'+direction+' image"]')
assert.equal(await p.textContent('figcaption span'),await p.locator('.slides img:visible').getAttribute('alt'))
const box=await p.locator('.slides img:visible').boundingBox()
assert(Math.abs(box.width/box.height-.75)<.001)
if(width===1440)await p.screenshot({path:'/tmp/hero'+index+'.jpg'})
}
if(width===375){await p.click('#menu');await p.keyboard.press('Escape');assert(await p.isHidden('nav'))}
}
}
await p.click('form button')
assert(await p.locator(':invalid').count()>0)
for(const [name,value] of Object.entries({name:'Alex',email:'alex@example.org',message:'Rose & iris'}))await p.fill('[name='+name+']',value)
await p.selectOption('select','Retail & Market Development')
assert(await p.evaluate(()=>document.querySelector('form').checkValidity()))
await p.click('form button')
await p.getByRole('status').filter({hasText:'Your enquiry has been sent'}).waitFor()
console.log(width,'passed')
}
await browser.close()
