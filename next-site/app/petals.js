import {Scene, PerspectiveCamera, WebGLRenderer, MeshStandardMaterial, DoubleSide,
  PlaneGeometry, InstancedMesh, Object3D, Color, HemisphereLight, DirectionalLight} from 'three'

// Bend a subdivided sheet into a cupped petal with a tapered base and curled lip.
function geometry(){
  const mesh=new PlaneGeometry(1,1,16,16)
  const pos=mesh.attributes.position
  for(let i=0;i<pos.count;i++){
    const u=pos.getX(i)*2,v=pos.getY(i)+.5
    const width=Math.pow(Math.sin(Math.PI*v),.43)*(.35+.25*v)
    pos.setXYZ(i,u*width,v-.5-.05*Math.cos(u*Math.PI)*v*v,
      .24*u*u*width+.19*v*v+.09*Math.sin(4*u)*v*v)
  }
  mesh.computeVertexNormals()
  return mesh
}
export function mount(hero,home){
  const canvas=document.createElement('canvas')
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if(!context)return
  const renderer=new WebGLRenderer({canvas,context,alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
  canvas.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:1'
  canvas.setAttribute('aria-hidden','true')
  hero.append(canvas)
  const fallback=hero.querySelector('.air')
  if(fallback)fallback.hidden=true
  const scene=new Scene(),camera=new PerspectiveCamera(45,1,.1,60)
  camera.position.z=12
  const key=new DirectionalLight(0xffecd0,2.8)
  key.position.set(-4,6,4)
  scene.add(key,new HemisphereLight(0xfff6eb,0xe2a28d,1.8))
  const count=home?24:12
  const flowers=new InstancedMesh(geometry(),new MeshStandardMaterial({
    side:DoubleSide,roughness:.39,metalness:.13
  }),count)
  flowers.frustumCulled=false
  scene.add(flowers)
  const temp=new Object3D()
  const flakes=Array.from({length:count},(_,i)=>{
    flowers.setColorAt(i,new Color(['#870320','#c32a49','#ed8b86','#a4092a','#e0ad58'][i%5]))
    return {x:(i*.618034+.04)%1,y:(i*.3823+.21)%1,z:Math.sin(i*32)*3,
      speed:.041+.026*Math.cos(i*43)**2,size:.12+.22*((i*7.3)%5)/5}
  })
  let frame,last=0,time=0,px=0,py=0,wind=0,depth=0,visible=false
  const resize=new ResizeObserver(()=>{
    camera.aspect=hero.clientWidth/hero.clientHeight
    camera.updateProjectionMatrix()
    renderer.setSize(hero.clientWidth,hero.clientHeight)
  })
  resize.observe(hero)
  function pointer(e){
    const r=hero.getBoundingClientRect()
    px=(e.clientX-r.left)/r.width-.5
    py=(e.clientY-r.top)/r.height-.5
  }
  hero.addEventListener('pointermove',pointer)
  function draw(now){
    frame=requestAnimationFrame(draw)
    if(now-last<30)return
    time+=Math.min(.06,(now-last)/1000)
    last=now
    wind+=(px-wind)*.07
    depth+=(py-depth)*.07
    flakes.forEach(({x,y,z,speed,size},i)=>{
      const height=.82843*(12-z)
      let u=x+.05*Math.sin(time*.65+i)+wind*z*.045
      const v=((y+time*speed)%1)*1.14-.07+depth*z*.025
      // Leave clear space for the copy and the couple's faces.
      if(camera.aspect<1)u=u<.5?u*.24:1-(1-u)*.24
      else if(u<.46)u+=Math.sin(i)*.035
      let scale=size*(home?1:1.5)
      if(camera.aspect>=1&&v>.18&&v<.82&&((u>.055&&u<.45)||(home&&u>.62&&u<.84))){
        scale*=Math.max(.06,1-Math.min(v-.18,.82-v)*12)
      }
      temp.position.set((u-.5)*height*camera.aspect,(.5-v)*height,z)
      temp.rotation.set(time*.86+i,Math.sin(i+time*.95)*1.5,time*.64+i*2)
      temp.scale.setScalar(scale)
      temp.updateMatrix()
      flowers.setMatrixAt(i,temp.matrix)
    })
    flowers.instanceMatrix.needsUpdate=true
    renderer.render(scene,camera)
  }
  function update(){
    cancelAnimationFrame(frame)
    if(visible&&!document.hidden)frame=requestAnimationFrame(draw)
  }
  const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()})
  view.observe(hero)
  document.addEventListener('visibilitychange',update)
  return ()=>{
    cancelAnimationFrame(frame)
    view.disconnect()
    resize.disconnect()
    hero.removeEventListener('pointermove',pointer)
    document.removeEventListener('visibilitychange',update)
    flowers.dispose()
    flowers.geometry.dispose()
    flowers.material.dispose()
    renderer.dispose()
    canvas.remove()
    if(fallback)fallback.hidden=false
  }
}
