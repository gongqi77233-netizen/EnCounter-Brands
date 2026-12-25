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
 message.oninput=()=>message.setCustomValidity(message.value.trim()?'':'Please enter a message.')
 form.onsubmit=e=>{
 e.preventDefault()
 const {name,email,company,service,message}=Object.fromEntries(new FormData(form))
 location.href='mailto:'+form.dataset.to+'?subject='+encodeURIComponent(service+' enquiry')+'&body='+encodeURIComponent([message,'',name,company,email].join('\r\n'))
 }
}
