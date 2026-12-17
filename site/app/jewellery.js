import * as T from 'three'

// A lathed comfort-fit band with polished edges and a vaulted outer face.
function band(radius,width){
  const points=[[-.04,-.7],[-.02,-.96],[.015,-1],[.04,-.91],[.06,-.6],[.073,0],[.06,.6],[.04,.91],[.015,1],[-.02,.96],[-.04,.7],[-.05,0],[-.04,-.7]]
  return new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(radius+x,y*width)),128)
}
function studio(){
  const w=256,h=128,bytes=new Uint8Array(w*h*4)
  for(let i=0;i<w*h;i++){
    const x=i%w/w,y=Math.floor(i/w)/h
    const strip=(p,width)=>Math.exp(-(((x-p)/width)**2))
    const light=Math.min(1,.13+.17*y+.5*Math.cos(7*y)**24+.96*strip(.22,.045)+strip(.62,.05)+.7*strip(.89,.012))
    bytes.set([255*light,235*light,210*light,255],4*i)
  }
  const map=new T.DataTexture(bytes,w,h)
  map.mapping=T.EquirectangularReflectionMapping
  map.needsUpdate=true
  return map
}
export function createRings(box){
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,4/3,.1,25)
  camera.position.z=6.75
  const env=studio()
  scene.environment=env
  const gold=new T.MeshStandardMaterial({color:0xffc366,metalness:.94,roughness:.17,envMapIntensity:2.3})
  const bright=new T.MeshStandardMaterial({color:0xffe4ae,metalness:.88,roughness:.1,envMapIntensity:2.7})
  const gem=new T.MeshStandardMaterial({color:0xf1f8ff,metalness:.54,roughness:.07,flatShading:true,envMapIntensity:1.65})
  const group=new T.Group()
  scene.add(group)
  function mesh(parent,geometry,material,x,y,z){
    const m=new T.Mesh(geometry,material)
    m.position.set(x,y,z);parent.add(m)
    return m
  }
  const first=mesh(group,band(1,.17),gold,-.64,0,0)
  first.rotation.x=1.14
  for(const y of [-.116,.116])mesh(first,new T.TorusGeometry(1.055,.012,8,112),bright,0,y,0).rotation.x=Math.PI/2
  const second=mesh(group,band(.9,.085),bright,.64,0,0)
  second.rotation.x=-.73
  const jewel=new T.Group()
  second.add(jewel)
  jewel.rotation.x=-Math.PI/2
  jewel.position.z=-.94
  mesh(jewel,new T.CylinderGeometry(.257,.105,.17,12),gold,0,.075,0)
  mesh(jewel,new T.CylinderGeometry(.16,.29,.155,12),gem,0,.235,0)
  const stones=new T.OctahedronGeometry(.048,0)
  for(let i=-9;i<=9;i++){
    if(Math.abs(i)<3)continue
    const a=i*.122
    mesh(second,stones,gem,.968*Math.sin(a),0,-.968*Math.cos(a))
  }
  const lamp=new T.DirectionalLight(0xffefd6,3.5)
  lamp.position.set(2,4,3);scene.add(lamp)
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let x=0,y=0,frame,active=false,scroll=0
  function draw(now){
    const t=motion.matches?0:now*.0006
    const tilt=motion.matches?0:scroll*.3+x*.35
    group.rotation.set(.08+Math.sin(t)*.09+y*.3,.23+tilt,-.25+.09*Math.cos(t))
    renderer.render(scene,camera)
  }
  function loop(now){
    draw(now)
    if(active&&!motion.matches)frame=requestAnimationFrame(loop)
  }
  function update(){
    cancelAnimationFrame(frame)
    if(active)loop(performance.now())
  }
  function resize(){
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))
    renderer.setSize(box.clientWidth,box.clientHeight,false)
    update()
  }
  function move(e){
    if(motion.matches)return
    const b=box.getBoundingClientRect()
    x=(e.clientX-b.left)/b.width-.5
    y=(e.clientY-b.top)/b.height-.5
  }
  function reset(){x=y=0}
  function measure(){
    if(active&&!motion.matches)scroll=box.getBoundingClientRect().top/innerHeight-.5
  }
  const size=new ResizeObserver(resize)
  size.observe(box)
  box.addEventListener('pointermove',move)
  box.addEventListener('pointerleave',reset)
  window.addEventListener('scroll',measure,{passive:true})
  motion.addEventListener('change',update)
  box.append(renderer.domElement)
  box.classList.add('rendered')
  resize()
  return {
    visible(on){active=on;measure();update()},
    destroy(){
      active=false;cancelAnimationFrame(frame);size.disconnect()
      window.removeEventListener('scroll',measure)
      box.removeEventListener('pointermove',move)
      box.removeEventListener('pointerleave',reset)
      motion.removeEventListener('change',update)
      scene.traverse(m=>m.geometry?.dispose())
      for(const material of [gold,bright,gem,env])material.dispose()
      renderer.dispose();renderer.domElement.remove();box.classList.remove('rendered')
    }
  }
}
