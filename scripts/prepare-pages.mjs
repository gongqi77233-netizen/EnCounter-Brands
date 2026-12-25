import fs from 'node:fs'
const repo=process.env.GITHUB_REPOSITORY||'gongqi77233-netizen/EnCounter-Brands'
const [owner,name]=repo.split('/')
const base='/'+name
const origin='https://'+owner+'.github.io'
for(const file of fs.readdirSync('dist',{recursive:true})){
 const full='dist/'+file
 if(!fs.statSync(full).isFile())continue
 if(String(file).endsWith('.html')){
  let html=fs.readFileSync(full,'utf8')
  html=html.replace(/(href|src|action)="\/(?!\/)/g,'$1="'+base+'/').replaceAll(origin+'/',origin+base+'/')
  fs.writeFileSync(full,html.replace('data-endpoint="/api/contact/"','data-endpoint="https://encounter-brands.vercel.app/api/contact/"'))
 }else if(String(file).endsWith('.css')){
  fs.writeFileSync(full,fs.readFileSync(full,'utf8').replace(/url\(\//g,'url('+base+'/'))
 }
}
const paths=['/','/services/','/services/consulting/','/services/distribution/','/services/retail/','/about/','/contact/']
fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>'+origin+base+p+'</loc></url>').join('')+'</urlset>')
fs.writeFileSync('dist/.nojekyll','')
