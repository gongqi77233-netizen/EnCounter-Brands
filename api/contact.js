import nodemailer from 'nodemailer'

const recipient='encounterbrands@gmail.com'
const services=new Set(['Consulting','Brand Representation','Retail & Market Development','General enquiry'])
const address=/^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/
export function validateContact(input){
 if(!input||typeof input!=='object'||Array.isArray(input))return null
 const values={}
 for(const name of ['name','email','company','service','message','website']){
  if(input[name]!==undefined&&typeof input[name]!=='string')return null
  values[name]=(input[name]||'').trim()
 }
 if(values.website)return {honeypot:true}
 if(!values.name||values.name.length>120||!address.test(values.email)||values.email.length>254||values.company.length>200||!services.has(values.service)||!values.message||values.message.length>5000)return null
 return values
}
export async function deliverContact(contact,password,createTransport=nodemailer.createTransport){
 const transport=createTransport({host:'smtp.gmail.com',port:465,secure:true,auth:{user:recipient,pass:password.replace(/\s/g,'')},connectionTimeout:10000,greetingTimeout:10000,socketTimeout:15000})
 try{
  const result=await transport.sendMail({from:{name:'EnCounter Website',address:recipient},to:recipient,replyTo:{name:contact.name,address:contact.email},subject:contact.service+' enquiry',text:['New website enquiry','', 'Name: '+contact.name,'Email: '+contact.email,'Company: '+(contact.company||'Not provided'),'Service: '+contact.service,'','Message:',contact.message].join('\n')})
  if(!result.accepted?.some(value=>String(value).toLowerCase()===recipient))throw Error('Recipient not accepted')
 }finally{transport.close?.()}
}
export function createContactHandler({getPassword=()=>process.env.GMAIL_APP_PASSWORD,deliver=deliverContact}={}){
 return async(req,res)=>{
  res.setHeader('Cache-Control','no-store')
  const origin=req.headers?.origin
  if(origin){
   const host=req.headers.host
   const allowed=new Set(['https://gongqi77233-netizen.github.io',host?'https://'+host:''])
   if(!allowed.has(origin))return res.status(403).json({error:'Please send your enquiry from the EnCounter website.'})
   res.setHeader('Access-Control-Allow-Origin',origin)
   res.setHeader('Vary','Origin')
   res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS')
   res.setHeader('Access-Control-Allow-Headers','Content-Type')
  }
  if(req.method==='OPTIONS')return res.status(204).end()
  if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Please use the contact form to send your message.'})}
  if(!String(req.headers?.['content-type']||'').includes('application/json'))return res.status(415).json({error:'Please send a JSON message.'})
  let input=req.body
  try{
   if(typeof input==='string'){
    if(Buffer.byteLength(input)>20000)return res.status(413).json({error:'Your message is too long.'})
    input=JSON.parse(input)
   }
   if(Buffer.byteLength(JSON.stringify(input)||'')>20000)return res.status(413).json({error:'Your message is too long.'})
  }catch{return res.status(400).json({error:'Please check your message and try again.'})}
  const contact=validateContact(input)
  if(!contact)return res.status(400).json({error:'Please complete the required fields using a valid email address.'})
  if(contact.honeypot)return res.status(200).json({success:true})
  const password=getPassword()?.trim()
  if(!password)return res.status(503).json({error:'We could not send your message right now. Please email encounterbrands@gmail.com directly. Your message has not been sent.'})
  try{
   await deliver(contact,password)
   return res.status(200).json({success:true})
  }catch{
   return res.status(502).json({error:'We could not send your message. Please try again or email encounterbrands@gmail.com directly. Your message has not been sent.'})
  }
 }
}
export default createContactHandler()
