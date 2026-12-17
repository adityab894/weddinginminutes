import {cpSync,existsSync,mkdirSync,readFileSync,readdirSync,writeFileSync} from 'node:fs'
const pages = {}
for(const file of readdirSync('out').filter(f=>f.endsWith('.html'))){
  const route = file==='index.html'?'/':'/'+file.slice(0,-5)
  pages[route]=readFileSync('out/'+file,'utf8')
}
if(!pages['/']||!pages['/contact']||Object.keys(pages).length<33)throw Error('Missing Next.js pages')
mkdirSync('dist/server',{recursive:true})
// Only ship the current films. The original portraits stay in the studio archive.
const retired=new Set(['creator.webp','portrait.mp4','portrait.webp','ritual.mp4','ritual.webp',
  'celebration.mp4','celebration.webp','courtyard.mp4','courtyard.webp','mandap.mp4','mandap.webp'])
// All navigation uses plain links and the Worker serves the rendered HTML.
// Avoid shipping duplicate pages and static Next router prefetch payloads.
cpSync('out','dist/client',{recursive:true,filter:path=>{
  const name=path.split(/[\\/]/).pop()
  if(retired.has(name)||name.endsWith('.html'))return false
  return !name.endsWith('.txt')||name.endsWith('-license.txt')
}})
if(existsSync('.openai/hosting.json'))cpSync('.openai/hosting.json','dist/.openai/hosting.json')
cpSync('drizzle','dist/.openai/drizzle',{recursive:true})
writeFileSync('dist/server/index.js','const pages = '+JSON.stringify(pages)+'\n'+readFileSync('worker.mjs','utf8'))
