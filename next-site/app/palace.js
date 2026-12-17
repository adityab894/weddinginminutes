import {createGathering} from './gathering.js'
import {createCouple} from './couple.js'
import * as T from 'three'

const PI=Math.PI, clamp=x=>Math.max(0,Math.min(1,x))
function smooth(x){x=clamp(x);return x*x*(3-2*x)}
export function mount(hero){
  const canvas=document.createElement('canvas')
  const context=canvas.getContext('webgl2',{antialias:true,alpha:false})
  if(!context)return
  const renderer=new T.WebGLRenderer({canvas,context,antialias:true})
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(48,1,.08,135)
  const tour=hero.parentElement
  let seed=87
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647
  const rose=0xdb9374,cream=0xffdfb2,gold=0xf8b551,rust=0x9e4835,red=0x8f0c2c,night=0x34122d
  const stone=new T.MeshStandardMaterial({roughness:.8})
  const metal=new T.MeshStandardMaterial({metalness:.44,roughness:.3,emissive:0x582604})
  const lit=new T.MeshBasicMaterial()
  const cube=new T.BoxGeometry(),round=new T.SphereGeometry(1,10,7),post=new T.CylinderGeometry(1,1,1,14)
  const flower=new T.IcosahedronGeometry(1,0)
  const dome=new T.LatheGeometry([[0,0],[.82,0],[1,.32],[.98,.55],[.83,.8],[.5,1.04],[.18,1.23],[0,1.46]].map(p=>new T.Vector2(...p)),36)
  const groups=new Map(),tmp=new T.Object3D()
  let parent=scene
  function put(g,c,x,y,z,w,h,d,rz=0,ry=0,m=c===gold?metal:stone){
    const k=parent.id+':'+g.id+':'+m.id
    if(!groups.has(k))groups.set(k,{parent,g,m,items:[]})
    tmp.position.set(x,y,z);tmp.rotation.set(0,ry,rz,'YXZ');tmp.scale.set(w,h,d);tmp.updateMatrix()
    groups.get(k).items.push([tmp.matrix.clone(),c])
  }
  const box=(...a)=>put(cube,...a),ball=(...a)=>put(round,...a)
  const patch=document.createElement('canvas')
  patch.width=patch.height=64
  const ctx=patch.getContext('2d')
  const gradient=ctx.createRadialGradient(32,32,0,32,32,32)
  ;[[0,1],[.12,.69],[.42,.18],[1,0]].forEach(([o,a])=>gradient.addColorStop(o,'rgba(255,255,255,'+a+')'))
  ctx.fillStyle=gradient;ctx.fillRect(0,0,64,64)
  const soft=new T.CanvasTexture(patch)
  const haze=new T.MeshBasicMaterial({map:soft,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
  const shade=new T.MeshBasicMaterial({map:soft,transparent:true,depthWrite:false,opacity:.75})
  const disk=new T.PlaneGeometry(),floorDisk=new T.PlaneGeometry().rotateX(-PI/2)
  const halo=(x,y,z,size)=>put(disk,0xff9836,x,y,z+.08,size,size,1,0,0,haze)
  const shadow=(x,z,r)=>put(floorDisk,0x301024,x,.016,z,r,r,r,0,0,shade)
  const glow=(x,y,z,r=.055)=>put(round,0xffefaa,x,y,z,r,r,r,0,0,lit)
  const rod=(c,x,y,z,r,h)=>put(post,c,x,y,z,r,h,r)
  function column(x,z,h,r){
    rod(cream,x,h/2,z,r,h)
    for(const a of [0,h])for(const [off,s] of [[.13,1.65],[.32,1.45],[.46,1.32],[.59,1.12]]){
      rod(off===.32||off===.59?gold:rose,x,a+(a?-off:off),z,r*s,.14)
    }
    for(let i=0;i<8;i++)rod(gold,x+Math.sin(i*PI/4)*r,h/2,z+Math.cos(i*PI/4)*r,.016,h-.9)
  }
  function crown(x,y,z,r){
    rod(rust,x,y,z,r*1.14,.3)
    rod(gold,x,y+.18,z,r*1.18,.085)
    put(dome,cream,x,y+.2,z,r,r,r)
    for(let i=0;i<16;i++){
      const a=i*PI/8
      put(dome,rose,x+Math.cos(a)*r*.15,y+.2,z+Math.sin(a)*r*.15,r*.876,r*.96,r*.876)
    }
    rod(gold,x,y+r*1.52,z,.044,r)
    for(let j=0;j<3;j++)ball(gold,x,y+r*(1.45+.16*j),z,r*(.14-j*.035),r*.1,r*(.14-j*.035))
  }
  function pavilion(x,y,z,r){
    box(rose,x,y,z,r*2,.28,r*2)
    for(const side of [-1,1])for(const back of [-1,1])rod(cream,x+side*r*.72,y+r*.72,z+back*r*.72,.09,1.5*r)
    glow(x,y+r*.69,z,.19)
    crown(x,y+r*1.45,z,r)
  }
  // Scalloped extruded arch with concentric sandstone and gilded mouldings.
  function arc(r){
    return Array.from({length:121},(_,k)=>{
      const a=k*PI/120,s=r*(1+.047*Math.abs(Math.sin(12*a)))
      return [s*Math.cos(a),s*(Math.sin(a)+.18*Math.sin(a)**12)]
    })
  }
  function rim(inside,outside,depth){
    const shape=new T.Shape()
    const points=arc(inside).concat(outside?arc(outside).reverse():[[-inside,inside*1.39],[inside,inside*1.39]])
    points.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y))
    shape.closePath()
    return new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false})
  }
  const arches=[rim(1,0,.22),rim(1,1.05,.25),rim(1.05,1.13,.24),rim(1.13,1.16,.26)]
  function portal(x,y,z,r){
    for(let i=0;i<4;i++)put(arches[i],[rose,gold,rust,cream][i],x,y,z,r,r,r)
    for(const s of [-1,1])column(x+s*r,z+r*.11,y,r*.095)
  }
  function bloom(x,y,z,r){
    for(let k=0;k<7;k++)put(flower,[0xae0a36,0xff6065,0xf9ac28,0xffce97,0x721127][Math.floor(rnd()*5)],
      x+(rnd()-.5)*r*2,y+(rnd()-.5)*r*2,z+(rnd()-.5)*r,r*.72,r*.62,r*.6,rnd()*PI)
  }
  function lights(x1,x2,z,y,sag,n){
    for(let j=0;j<=n;j++){
      const t=j/n
      glow(x1+(x2-x1)*t,y-4*sag*t*(1-t),z,.042);halo(x1+(x2-x1)*t,y-4*sag*t*(1-t),z,.44)
    }
  }
  function lamp(x,z,h){
    halo(x,h+.18,z,1.65);shadow(x,z,1.9);rod(gold,x,h/2,z,.055,h)
    rod(gold,x,.09,z,.28,.18)
    ball(gold,x,h,z,.31,.095,.31)
    put(round,0xffdf83,x,h+.19,z,.072,.18,.072,0,0,lit)
  }
  scene.fog=new T.FogExp2(0xffb582,.021)
  const sky=new T.Mesh(new T.SphereGeometry(95,32,24),new T.ShaderMaterial({
    side:T.BackSide,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 d;void main(){
      vec3 v=normalize(d);float h=max(v.y,0.);
      vec3 c=mix(vec3(1.,.68,.32),vec3(.75,.19,.21),smoothstep(0.,.3,h));
      c=mix(c,vec3(.079,.026,.16),smoothstep(.15,.62,h));
      float s=distance(v,normalize(vec3(.49,.26,-1.)));
      gl_FragColor=vec4(c+vec3(1.,.65,.23)*(.06/(s+.02)+1.-smoothstep(.043,.046,s)),1.);
      #include <colorspace_fragment>
    }`
  }))
  scene.add(sky,new T.HemisphereLight(0xffe4d2,0xe9a0b4,1.28))
  const sun=new T.DirectionalLight(0xffd394,2.15)
  sun.position.set(13,13,5);scene.add(sun)
  const torch=new T.PointLight(0xffb681,10,15)
  torch.position.set(0,3.7,-24.4);scene.add(torch)
  box(0xcf8a70,0,-.16,-7,80,.3,85)
  for(let i=-39;i<25;i+=2)box(rust,0,0,i,60,.012,.02)
  for(let i=-24;i<=24;i+=2)box(rust,i,0,-6,.02,.012,64)
  box(red,0,.018,-3,3.9,.03,55)
  for(const s of [-1,1]){
    for(const x of [1.64,1.74,1.91])box(gold,s*x,.04,-3,.032,.01,55)
    for(let i=-23;i<21;i+=2){
      lamp(2.35*s,i,.55)
      bloom(2.85*s,.17,i,.27)
      box(gold,1.51*s,.045,i,.17,.01,.17,0,PI/4)
    }
  }
  portal(0,4.85,-.55,3.35)
  for(const s of [-1,1]){
    box(rose,s*4.28,4.75,-.3,1.86,9.5,1.25)
    box(rust,s*4.5,4.78,.34,.87,8.98,.14)
    for(let i=0;i<10;i++)box(gold,s*4.5,.82+i*.88,.45,.51,.51,.11,PI/4)
    for(const j of [0,1,2,3]){
      const x=s*(7.1+4.1*j)
      box(rose,x,3.6,-1,4.2,7.2,1.5)
      for(const h of [1.6,4.9]){
        box(night,x,h,-.21,2.84,2.7,.15)
        portal(x,h+.22,-.1,1.4)
        for(let k=-2;k<=2;k++)rod(gold,x+k*.39,h,-.02,.025,2.65)
        glow(x,h+.25,.05,.18)
      }
      for(const h of [.2,3.42,6.98,7.26])box(h===7.26?gold:cream,x,h,-.25,4.15,.14,1.6)
      pavilion(x,7.48,-.6,j?1.04:1.64)
      lights(x-2,x+2,.82,6.94,1.2,25)
      for(let k=0;k<14;k++)bloom(x-2+k*.3,3.55,.64,.2)
    }
    pavilion(s*4.32,9.74,0,.84)
  }
  for(let i=0;i<3;i++)box([rust,cream,gold][i],0,9.48+i*.17,0,10.7+i*.18,.17,2)
  crown(0,9.86,-.42,2.38)
  for(const [x,y] of arc(3.57).filter((_,i)=>i%2===0))bloom(x,y+4.86,.58,.22)
  const doors=[]
  for(const s of [-1,1]){
    parent=new T.Group();scene.add(parent);doors.push(parent)
    parent.position.set(3.25*s,0,-.38)
    const x=-s*1.625
    box(0x58142a,x,2.49,0,3.25,4.98,.19)
    for(const dx of [-1.53,-1.34,1.34,1.53])box(gold,x+dx,2.49,.11,.06,4.98,.07)
    for(const y of [.14,.36,2.49,4.6,4.83])box(gold,x,y,.12,3.2,.07,.08)
    for(let a=-2;a<=2;a++)for(let b=0;b<8;b++){
      const y=.63+b*.53
      box(gold,x+a*.49,y,.14,.35,.35,.04,PI/4)
      box(red,x+a*.49,y,.17,.29,.29,.05,PI/4)
      ball(gold,x+a*.49,y,.21,.061,.061,.061)
    }
    ball(gold,-s*.36,2.5,.26,.18,.18,.16)
    parent=scene
  }
  for(let i=0;i<8;i++){
    const z=-3-i*4
    for(const s of [-1,1]){
      parent=new T.Group();parent.position.set(s*8,0,z);parent.rotation.y=-s*PI/2;scene.add(parent)
      portal(0,4,0,2)
      box(cream,0,6.84,0,4.1,.22,1.4)
      parent=scene
      lamp(s*5,z,1.63)
      shadow(s*6.3,z,6);rod(rust,s*6.3,1.6,z,.17,3.2)
      for(let j=0;j<16;j++)bloom(s*6.3+rnd()*2-1,3.15+rnd()*1.6,z+rnd()*2-1,.48)
    }
    lights(-8,8,z,7.28,1.74,56)
  }
  box(rust,0,5,-33,52,10,1)
  for(let k=-4;k<=4;k++){portal(k*4,5,-32,2);pavilion(k*4,9.8,-33,1.4)}
  // The wedding pavilion, its flower canopy and four fabric-wrapped posts.
  for(let j=0;j<3;j++)box(j===1?gold:cream,0,.11+j*.21,-26,9-j*.5,.21,7-j*.5)
  for(const s of [-1,1])for(const z of [-23.55,-28.5]){
    column(s*3.28,z,5.9,.24)
    for(let k=0;k<36;k++)bloom(s*3.28+.31*Math.cos(k*.45),.72+k*.141,z+.31*Math.sin(k*.45),.17)
    for(let i=0;i<8;i++)rod(i%2?red:0xc62b49,s*(3.5+i*.094),3.18,z+.06*Math.sin(i*2),.092,5.1)
  }
  box(red,0,5.93,-26,8.44,.32,6.25)
  for(let i=0;i<45;i++){
    const x=i*.19-4.18
    bloom(x,5.85,-22.86,.32)
    const drop=.37+.61*Math.abs(Math.cos(x*1.38))
    rod(gold,x,5.63-drop/2,-22.86,.018,drop)
    glow(x,5.63-drop,-22.86,.064)
  }
  for(let i=0;i<5;i++)lights(-3.3,3.3,-24-i,5.64,.55,31)
  for(let i=0;i<4;i++)box(i%2?gold:rust,0,.71+i*.15,-26,1.6-i*.16,.15,1.6-i*.16)
  halo(0,1.32,-25.6,1.95);const flames=[]
  const fireShape=new T.LatheGeometry([[0,-1],[.64,-.85],[1,-.36],[.8,.2],[.37,.67],[0,1.28]].map(v=>new T.Vector2(...v)),9)
  const fireMat=[0xff7824,0xffb22d,0xfff3a5].map(color=>new T.MeshBasicMaterial({color}))
  for(let i=0;i<18;i++){
    const f=new T.Mesh(fireShape,fireMat[i%3])
    f.position.set(rnd()*.64-.32,1.39,-26+rnd()*.64-.32)
    f.scale.set(.115,.32,.115);flames.push(f);scene.add(f)
  }
  const pose=createCouple(scene,shade)
  const shower=createGathering(scene,{use:node=>{parent=node},ball,box,rod,shade})
  // A floral backdrop with gold strands behind the ceremony.
  box(0x640e23,0,3.14,-29.19,6.5,5.12,.18)
  for(let j=-14;j<=14;j++){
    const x=j*.214
    rod(gold,x,3.18,-29.04,.01,4.94)
    for(let k=0;k<8;k++)glow(x,1.1+k*.56+.16*Math.cos(j),-29,.035)
  }
  for(let j=0;j<=60;j++){
    const a=j*Math.PI/60
    bloom(2.59*Math.cos(a),1.74+3.26*Math.sin(a),-28.88,.23)
  }
  for(const {parent,g,m,items} of groups.values()){
    const batch=new T.InstancedMesh(g,m,items.length)
    items.forEach(([matrix,color],i)=>{batch.setMatrixAt(i,matrix);batch.setColorAt(i,new T.Color(color))})
    parent.add(batch)
  }

  const buttons=[...hero.querySelectorAll('.rail button')]
  const stops=[0,.162,.29,.32]
  const meter=document.createElement('div')
  meter.className='rounds'
  meter.innerHTML='<span></span><div>'+Array.from({length:7},(_,i)=>'<button aria-label="Phera '+(i+1)+'">'+(i+1)+'</button>').join('')+'</div><button class="auto">Play</button>'
  hero.append(meter)
  const auto=meter.querySelector('.auto')
  let playing=false,previous=0,roundIndex=-1,playhead=0,animated=null,clock=0
  function stop(){playing=false;previous=0;auto.textContent='Play'}
  function seek(t){
    scrollTo({top:tour.getBoundingClientRect().top+scrollY+(tour.offsetHeight-hero.clientHeight)*t,behavior:'instant'})
  }
  const story=hero.querySelector('.story'),copy=hero.querySelector('.copy')
  const titles=['','A courtyard of lights','Under the mandap','The pheras']
  let frame=0,visible=true,last=-1,px=0,py=0
  function request(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw)}
  function draw(ms){
    frame=0
    const h=hero.clientHeight,w=hero.clientWidth,mobile=w/h<.88
    let scroll=clamp(-tour.getBoundingClientRect().top/(tour.offsetHeight-h))
    if(playing){
      if(previous)playhead=Math.min(1,playhead+Math.min(ms-previous,100)/114000)
      animated=scroll=playhead
      previous=ms
      seek(scroll)
      if(scroll>=1)stop()
    }
    const target=scroll
    if(animated===null||target<.31||Math.abs(animated-target)>.115) animated=target
    const elapsed=Math.max(0,Math.min(120,ms-clock))
    clock=ms
    animated+=(target-animated)*(1-Math.exp(-elapsed/85))
    if(Math.abs(target-animated)<.00003)animated=target
    scroll=animated
    const journey=clamp((scroll-.32)/.63)
    const settle=smooth((scroll-.95)/.05)

    const p=scroll<.32?scroll*2.53:.8096+.15*journey+.0404*settle
    pose(journey,settle)
    shower(journey,settle)
    const current=Math.min(7,Math.floor(journey*7)+1)
    meter.hidden=scroll<.28
    if(roundIndex!==current){
      roundIndex=current
      meter.querySelector('span').textContent='Phera '+roundIndex+' of 7'
      meter.querySelectorAll(':scope > div > button').forEach((btn,i)=>btn.setAttribute('aria-current',i+1===roundIndex?'step':'false'))
    }
    meter.style.setProperty('--progress',journey*100+'%')
    if(scroll>=.999)auto.textContent='Replay'
    else if(!playing)auto.textContent='Play'
    const approach=smooth((p-.57)/.31)
    const enter=smooth(p/.29),inside=smooth((p-.32)/.54)
    const z=p<.35?T.MathUtils.lerp(mobile?27:23,1,p/.35):T.MathUtils.lerp(1,-20.7,(p-.35)/.65)
    cam.fov=mobile?62:48-3*settle
    cam.position.set((mobile?0:-4.1)*(1-enter)+Math.sin(inside*PI)*1.42+px*.35,2.24+(1-enter)*1.32+Math.sin(inside*PI)*.78+py*.12+approach*1.58-settle*1.16,z+approach*(mobile?5.4:1.54)-settle*(mobile?2.08:1.28))
    cam.lookAt(0,2.75+(1-enter)*3.02-approach*.99+settle*.53,T.MathUtils.lerp(Math.min(0,z-9),-26,approach))
    cam.setViewOffset(w,h,mobile?0:-w*.204*(1-enter),mobile?h*.168*(1-enter):0,w,h)
    sky.position.copy(cam.position)
    doors[0].rotation.y=1.56*smooth((p-.075)/.21)
    doors[1].rotation.y=-doors[0].rotation.y
    flames.forEach((f,i)=>{f.scale.y=.23+.14*Math.sin(ms*.009+i*2);f.rotation.z=.3*Math.sin(ms*.006+i)})
    const intro=1-smooth(p/.15)
    copy.style.opacity=intro
    copy.inert=intro<.15;hero.querySelector('.scroll').inert=intro<.15
    hero.style.setProperty('--intro',intro)
    const index=p<.24?0:p<.6?1:scroll<.319?2:3
    if(last!==index){
      last=index
      story.hidden=!index
      story.querySelector('small').textContent='0'+(index+1)+' / 04'
      story.querySelector('h2').textContent=titles[index]
      story.querySelector('a').hidden=index!==3
      buttons.forEach((b,i)=>b.setAttribute('aria-current',i===index?'step':'false'))
    }
    renderer.render(scene,cam)
    if((p>.74||playing||animated!==target)&&ms)request()
  }
  function resize(){
    renderer.setPixelRatio(Math.min(1.5,devicePixelRatio,1500/hero.clientWidth))
    renderer.setSize(hero.clientWidth,hero.clientHeight,false)
    request()
  }
  const controller=new AbortController(),opts={signal:controller.signal,passive:true}
  auto.onclick=()=>{
    if(playing)return stop()
    const position=-tour.getBoundingClientRect().top/(tour.offsetHeight-hero.clientHeight)
    playhead=(position>=.999 || position<.32) ? .32 : position
    seek(playhead)
    playing=true;auto.textContent='Pause';request()
  }
  meter.querySelectorAll(':scope > div > button').forEach((b,i)=>b.onclick=()=>{stop();seek(.32+.09*i+.0002)})
  for(const event of ['wheel','touchstart','keydown'])addEventListener(event,e=>{
    if(!meter.contains(e.target))stop()
  },opts)
  hero.addEventListener('click',e=>{if(!meter.contains(e.target))stop()},opts)
  buttons.forEach((b,i)=>b.addEventListener('click',()=>scrollTo({top:tour.getBoundingClientRect().top+scrollY+stops[i]*(tour.offsetHeight-hero.clientHeight),behavior:'smooth'}),opts))
  hero.querySelector('.scroll').addEventListener('click',e=>{e.preventDefault();buttons[1].click()},{signal:controller.signal})
  const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;request()})
  observer.observe(tour)
  addEventListener('scroll',request,opts)
  addEventListener('resize',resize,opts)
  document.addEventListener('visibilitychange',request,opts)
  hero.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return
    px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;request()
  },opts)
  canvas.setAttribute('aria-label','Palace wedding in 3D. A pandit and family shower the couple with petals during seven pheras. Scroll or use the four chapter buttons to explore.')
  hero.prepend(canvas)
  tour.classList.add('immersive')
  resize()
  function cleanup(){
    controller.abort();observer.disconnect();cancelAnimationFrame(frame);visible=false
    tour.classList.remove('immersive');copy.inert=false;copy.style.opacity=''
    canvas.remove()
    scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose();if(o.isInstancedMesh)o.dispose()})
    meter.remove();scene.traverse(o=>o.material?.map?.dispose());soft.dispose();renderer.dispose()
  }
  canvas.addEventListener('webglcontextlost',cleanup,opts)
  return cleanup
}









