// Offline concept film renderer. Uses @napi-rs/canvas and an external ffmpeg.
const {createCanvas,loadImage}=require('./.encoder/node_modules/@napi-rs/canvas')
const {spawn}=require('node:child_process')
const {once}=require('node:events')
const W=1600,H=900,fps=24
const canvas=createCanvas(W,H), ctx=canvas.getContext('2d')
ctx.imageSmoothingQuality='high'
const films=[
  ['lake','udaipur','fire',.71,.41],
  ['pinkcity','jaipur','hero',.74,.35],
  ['backwaters','kerala','bride',.79,.31]
]
let seed=4177
const random=()=> (seed=seed*16807%2147483647)/2147483647
const motes=Array.from({length:165},()=>({
  x:random()*3.2-1.6,y:random()*2.5-1.25,z:.32+random()*2.7,
  phase:random()*Math.PI*2,speed:.06+random()*.08,size:.7+random()*1.5
}))
const glow=createCanvas(96,96), g=glow.getContext('2d')
const b=g.createRadialGradient(48,48,0,48,48,48)
b.addColorStop(0,'#fff6d4');b.addColorStop(.55,'#ffcc82ce');b.addColorStop(1,'#f9aa4900')
g.fillStyle=b;g.fillRect(0,0,96,96)
function air(t,flash){
  ctx.save()
  ctx.globalCompositeOperation='screen'
  for(const p of motes){
    const phase=p.phase+t*1.5, depth=p.z-.012*t
    const X=W/2+W*(p.x+.05*Math.sin(phase*.6))/depth
    const Y=H/2+H*(p.y-t*p.speed*.36+.014*Math.cos(phase))/depth
    const r=p.size/depth*(depth<.6?5:2.4)
    if(X<-r||X>W+r||Y<-r||Y>H+r) continue
    ctx.globalAlpha=(.55+.44*Math.sin(phase))*Math.min(.66,2/r)
    ctx.drawImage(glow,X-r,Y-r,2*r,2*r)
  }
  ctx.globalAlpha=.045+flash*.17
  ctx.drawImage(glow,W*(.28+.12*Math.sin(t*.6)),-H,H*1.9,H*1.9)
  ctx.restore()
}
async function render([name,scene,detail,x,y]){
  const shots=await Promise.all([name,scene,detail].map(s=>loadImage('public/'+s+'.webp')))
  const encoder=spawn(process.argv[2]||'ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',W+'x'+H,'-r',String(fps),'-i','pipe:0','-an','-c:v','libx264','-threads','4','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-movflags','+faststart','public/'+name+'.mp4'],{stdio:['pipe','inherit','inherit']})
  const done=once(encoder,'close')
  function shot(i,zoom,fx,fy,a=1){
    const img=shots[i],scale=Math.max(W/img.width,H/img.height)*zoom
    const w=img.width*scale,h=img.height*scale
    ctx.globalAlpha=a
    ctx.drawImage(img,(W-w)*fx,(H-h)*fy,w,h)
  }
  const dissolve=t=>.5-.5*Math.cos(Math.min(1,Math.max(0,t/.65))*Math.PI)
  for(let frame=0;frame<fps*12;frame++){
    const t=frame/fps
    const a=dissolve(t-4.5),b=dissolve(t-6.75),c=dissolve(t-9)
    if(a<1)shot(0,1+t*.018,x,y)
    if(a>0&&b<1)shot(1,1.13-(t-4.5)*.022,.36+.10*(t-4.5),.5,a)
    if(b>0&&c<1)shot(2,1.02+(t-6.75)*.029,.70,.43,b)
    if(c>0)shot(0,1.18-(t-9)*.024,x,y,c)
    ctx.globalAlpha=1
    air(t,4*(a*(1-a)+b*(1-b)+c*(1-c)))
    if(!encoder.stdin.write(Buffer.from(canvas.data())))await once(encoder.stdin,'drain')
  }
  encoder.stdin.end()
  if((await done)[0]!==0)throw new Error('Encoding failed for '+name)
  console.log('Rendered',name)
}
;(async()=>{for(const film of films)await render(film)})()
