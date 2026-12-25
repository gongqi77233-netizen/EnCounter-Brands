// Use the actual browser window height, including embedded browser resizing.
let viewportFrame
function syncViewportHeight(){
 cancelAnimationFrame(viewportFrame)
 viewportFrame=requestAnimationFrame(()=>{
  document.documentElement.style.setProperty('--viewport-height',window.innerHeight+'px')
 })
}
syncViewportHeight()
window.addEventListener('resize',syncViewportHeight,{passive:true})
window.visualViewport?.addEventListener('resize',syncViewportHeight,{passive:true})

const menu=document.querySelector('#menu')
function toggle(open){
 menu.setAttribute('aria-expanded',String(open))
 menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')
 menu.textContent=open?'Close −':'Menu +'
}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggle(false);menu.focus()}
})
document.querySelector('header').onfocusout=e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))toggle(false)}
let current=0
const slides=document.querySelectorAll('.slides img')
document.querySelectorAll('figcaption button').forEach((b,i)=>b.onclick=()=>{
 current=(current+(i?1:2))%3
 slides.forEach((s,j)=>s.hidden=j!==current)
 document.querySelector('figcaption span').textContent=slides[current].alt
})
const form=document.querySelector('form')
if(form){
 const message=form.elements.message
 const button=form.querySelector('button[type="submit"]')
 const status=form.querySelector('.form-status')
 message.oninput=()=>message.setCustomValidity(message.value.trim()?'':'Please enter a message.')
 form.onsubmit=async e=>{
  e.preventDefault()
  if(form.getAttribute('aria-busy')==='true')return
  if(!form.reportValidity())return
  const body=Object.fromEntries(new FormData(form))
  const original=button.innerHTML
  button.disabled=true
  form.setAttribute('aria-busy','true')
  status.textContent='Sending your enquiry…'
  try{
   const response=await fetch(form.dataset.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(25000)})
   const result=await response.json().catch(()=>({}))
   if(!response.ok||!result.success)throw Error(result.error||'Your enquiry could not be sent. Please email encounterbrands@gmail.com directly.')
   form.reset()
   status.textContent='Thank you. Your enquiry has been sent. We will reply to the email address you provided.'
  }catch(error){
   status.textContent=error.name==='TimeoutError'?'We could not confirm delivery. Please email encounterbrands@gmail.com directly before resending.':error.message
  }finally{
   form.removeAttribute('aria-busy')
   button.disabled=false
   button.innerHTML=original
   status.focus()
  }
 }
}
