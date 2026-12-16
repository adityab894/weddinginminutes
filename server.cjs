const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',webp:'image/webp',woff2:'font/woff2',svg:'image/svg+xml'}
http.createServer(async(req,res)=>{
function fail(n){res.writeHead(n);res.end()}
try{
if(req.method==='POST'&&req.url==='/enquiries'){
if(req.headers['content-type']!=='application/json'||req.headers.origin!=='http://'+req.headers.host)return fail(403)
let body=''
req.setEncoding('utf8')
for await(const chunk of req){body+=chunk;if(body.length>16000)return fail(413)}
const {id,fields}=JSON.parse(body)
if(!/^[a-f0-9-]{36}$/.test(id)||!Array.isArray(fields))return fail(400)
const data=Object.fromEntries(fields)
if(!data.name?.trim()||!data.consent||!/^\+?\d{8,15}$/.test(data.phone.replace(/[ ()-]/g,''))||!(data.month||data.business))return fail(400)
fs.mkdirSync('enquiries',{recursive:true})
fs.writeFileSync('enquiries/'+id+'.json',JSON.stringify({fields,saved:new Date()},null,2))
return fail(204)}
const name=req.url.split('?')[0].slice(1)||'index.html'
if(!/^[a-z0-9-]+\.[a-z0-9]+$/.test(name))return fail(404)
const file=path.join(__dirname,'public',name)
if(!fs.existsSync(file))return fail(404)
res.setHeader('Content-Type',types[name.split('.')[1]]||'text/plain')
fs.createReadStream(file).pipe(res)
}catch{fail(400)}
}).listen(Number(process.env.PORT||4173),'127.0.0.1',function(){console.log('http://127.0.0.1:'+this.address().port)})

