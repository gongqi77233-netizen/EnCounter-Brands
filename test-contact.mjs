import test from 'node:test'
import assert from 'node:assert/strict'
import {createContactHandler,validateContact,deliverContact} from './api/contact.js'
const valid={name:'Alex',email:'alex@example.org',company:'Test company',service:'Retail & Market Development',message:'A fragrance market enquiry.'}
function reply(){return {statusCode:0,headers:{},body:null,setHeader(k,v){this.headers[k]=v},status(n){this.statusCode=n;return this},json(v){this.body=v;return this},end(){return this}}}
const request=(body=valid,method='POST')=>({method,headers:{'content-type':'application/json'},body})
test('only reports success after successful delivery',async()=>{
 const res=reply();let delivered
 await createContactHandler({getPassword:()=> 'placeholder',deliver:async body=>{delivered=body}})(request(),res)
 assert.equal(res.statusCode,200);assert.equal(res.body.success,true);assert.equal(delivered.email,valid.email)
})
test('missing credentials and SMTP errors never report sent',async()=>{
 for(const [options,status] of [[{getPassword:()=>''},503],[{getPassword:()=> 'placeholder',deliver:async()=>{throw Error('SMTP failed')}},502]]){
  const res=reply();await createContactHandler(options)(request(),res)
  assert.equal(res.statusCode,status);assert(!res.body.success);assert(res.body.error.includes('has not been sent'))
 }
})
test('rejects malformed input and unrecognized services',async()=>{
 for(const body of [{...valid,email:'bad\r\nBcc:a@b.c'},{...valid,service:'Other'},{...valid,message:' '},'{bad']){
  const res=reply();await createContactHandler()(request(body),res);assert.equal(res.statusCode,400)
 }
 assert.equal(validateContact({...valid,company:{}}),null)
})
test('honeypot does not deliver and methods are restricted',async()=>{
 let called=false
 const handler=createContactHandler({deliver:async()=>{called=true}})
 const res=reply();await handler(request({...valid,website:'spam'}),res);assert.equal(res.statusCode,200);assert(!called)
 const get=reply();await handler(request({},'GET'),get);assert.equal(get.statusCode,405)
})
test('message has fixed Gmail recipient and visitor reply-to',async()=>{
 let options,mail
 await deliverContact(valid,'place holder',o=>{options=o;return {sendMail:async m=>{mail=m;return {accepted:['encounterbrands@gmail.com']}},close(){}}})
 assert.equal(mail.to,'encounterbrands@gmail.com');assert.equal(mail.from.address,mail.to);assert.equal(mail.replyTo.address,valid.email)
 assert(mail.text.includes(valid.company)&&mail.text.includes(valid.message));assert.equal(options.port,465);assert(options.secure)
})
test('allows the existing GitHub Pages origin and rejects other origins',async()=>{
 for(const [origin,expected] of [['https://gongqi77233-netizen.github.io',204],['https://unrelated.example',403]]){
  const req={...request({},'OPTIONS'),headers:{origin,host:'encounter-brands.vercel.app'}};const res=reply()
  await createContactHandler()(req,res);assert.equal(res.statusCode,expected)
 }
})
