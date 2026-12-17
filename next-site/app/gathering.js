import * as T from 'three'
import {sculpt,dress} from './tailoring.js'
const {sin,cos,PI}=Math
const ease=t=>T.MathUtils.smoothstep(t,0,1)
const gold=0xf8b551,ivory=0xffedd6,saffron=0xff8517

// Local +Z is the direction each guest faces. Moving arms have their own batches.
export function createGathering(scene,{use,ball,box,rod,shade}){
  const loader=new T.TextureLoader()
  const faces=loader.load('/guests.webp'),fabric=loader.load('/brocade.webp')
  faces.colorSpace=fabric.colorSpace=T.SRGBColorSpace
  const group=(parent,x=0,y=0,z=0)=>{
    const g=new T.Group()
    parent.add(g);g.position.set(x,y,z);return g
  }
  const assembly=group(scene)
  const people=[]
  // Atlas tile, location, yaw, garment, height, release time within a circuit.
  const places=[
    [0,0,-28.51,0,saffron,1,.424],
    [1,-2.14,-28.14,.54,0x027878,.94,.015],
    [2,2.14,-28.14,-.54,0x833950,1,.57],
    [3,2.95,-26.68,-1.06,0xe45484,.95,.15],
    [4,-2.95,-26.68,1.06,0x235189,1.02,.71],
    [5,-3.04,-24.99,1.65,0x922c61,.97,.285],
    [6,3.04,-24.99,-1.65,0xe59834,1,.85]
  ]
  for(const [id,x,z,yaw,tint,size,start] of places){
    const priest=id===0,woman=id%2===1,skin=[0xb96e43,0xb6704a,0x9d5b39,0xdb9362,0xad6842,0xc98658,0xa96245][id]
    const root=group(assembly,x,.64,z)
    root.name=priest?'Pandit':'Family '+id
    root.rotation.y=yaw;root.scale.setScalar(size)
    const shadow=new T.Mesh(new T.PlaneGeometry(1.9,1.35),shade.clone())
    shadow.material.color.setHex(0x4b1821)
    shadow.rotation.x=-PI/2;shadow.position.y=.008;root.add(shadow)
    const torso=group(root,0,priest?-.63:0,0)
    const head=group(torso,0,2.1,.016)
    use(root)
    if(priest){
      box(0x971a29,0,.094,0,1.22,.18,.81)
      box(gold,0,.16,0,1.24,.028,.83)
      for(const s of [-1,1]){
        ball(ivory,s*.26,.398,.12,.31,.16,.21)
        ball(0xffca5f,s*.18,.33,.245,.33,.125,.12,s*.26)
      }
    }else if(woman){
      dress(root,fabric,false,[[1.2,.213,.17],[1.03,.259,.214],[.65,.288,.228],[.04,.375,.303]],3,.048)
      root.children.at(-1).material.color.setHex(tint)
      rod(gold,0,.08,0,.357,.05)
    }else{
      for(const s of [-1,1]){
        rod(ivory,.113*s,.46,0,.099,.79)
        ball(skin,.113*s,.06,.053,.087,.059,.155)
      }
    }
    use(torso)
    dress(torso,fabric,false,[[1.824,.106,.104],[1.78,.264,.144],[1.61,.27,.179],[1.3,.222,.159],[1.17,.245,.174],...(priest||woman?[]:[[.69,.313,.222]])],2,.008)
    torso.children.at(-1).material.color.setHex(tint)
    ball(skin,0,1.86,0,.102,.19,.096)
    if(woman||priest){
      ball(priest?0xda3311:tint,.015,1.5,.185,.107,.425,.035,-.685)
      ball(gold,.084,1.49,.218,.012,.39,.014,-.685)
      for(let j=0;j<21;j++){
        const a=j*PI/20
        ball(priest?0x5e2815:gold,.157*cos(a),1.798-(priest?.39:.221)*sin(a),.11+.136*sin(a),.021,.021,.021)
      }
    }else{
      rod(gold,0,1.793,0,.119,.06)
      for(let j=0;j<8;j++)ball(gold,0,1.69-j*.09,.179,.018,.018,.018)
    }
    use(head)
    sculpt(head,woman,faces,id)
    const hair=id===2?0x75655e:0x231417
    if(!priest){
      ball(hair,0,.052,-.078,.141,.161,.137)
      ball(hair,0,.158,-.015,.136,.067,.157)
      if(woman){
        ball(hair,0,-.022,-.195,.108,.108,.117)
        for(let j=0;j<13;j++)ball(ivory,.114*cos(j*.49),-.02+.104*sin(j*.49),-.176,.023,.023,.023)
      }
    }else{
      ball(skin,0,.058,-.048,.134,.144,.136)
      ball(0xcec4ae,0,-.15,.035,.104,.096,.087)
    }
    for(const s of [-1,1]){
      ball(skin,.122*s,-.026,0,.024,.043,.03)
      if(woman)ball(gold,.131*s,-.089,.01,.023,.044,.026)
    }
    // Left hand cradles a brass bowl of petals. Right arm unfolds to cast.
    use(torso)
    ball(tint,.278,1.526,.05,.09,.261,.094,0,-.22)
    ball(skin,.224,1.32,.27,.078,.069,.215)
    ball(gold,.175,1.44,.43,.195,.106,.179)
    for(let j=0;j<13;j++)ball(j%2?0xffbc18:0xdb2147,.175+.115*cos(j*2.4),1.517+.017*sin(j),.43+.1*sin(j*2.4),.051,.036,.04)
    const shoulder=group(torso,-.262,1.69,0)
    use(shoulder)
    ball(tint,0,-.144,0,.092,.231,.092)
    ball(gold,0,-.308,0,.087,.016,.087)
    const elbow=group(shoulder,0,-.337,0)
    use(elbow)
    ball(skin,0,-.136,0,.066,.208,.066)
    for(let j=0;j<(woman?4:1);j++)ball(j%2?0xa01022:gold,0,-.258-j*.017,0,.068,.012,.067)
    ball(skin,0,-.37,0,.068,.104,.04)
    for(let j=0;j<4;j++)ball(skin,(j-1.5)*.028,-.456,.018,.016,.066,.017,0,-.21)
    const hand=group(elbow,0,-.445,.03)
    function gesture(lift){
      shoulder.rotation.set(-.29-lift*1.72,0,-.1,'ZXY')
      elbow.rotation.x=-1.13+.87*lift
    }
    gesture(1)
    const origin=hand.getWorldPosition(new T.Vector3())
    people.push({start,origin,gesture,head,priest})
  }
  use(scene)
  // One curved mesh, instanced for the entire shower.
  const geo=new T.PlaneGeometry(1,1,6,5)
  const v=geo.attributes.position
  for(let i=0;i<v.count;i++){
    const u=v.getX(i),t=v.getY(i)+.5
    v.setXYZ(i,u*(.74+.31*t)*Math.sqrt(sin(PI*t)),t-.5,.51*u*u+.21*t*t)
  }
  geo.computeVertexNormals()
  const count=68
  const petals=new T.InstancedMesh(geo,new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.65}),people.length*count)
  petals.name='Rose and marigold shower'
  petals.frustumCulled=false
  assembly.add(petals)
  let seed=39
  const random=()=> (seed=seed*16807%2147483647)/2147483647
  const flakes=Array.from({length:count},(_,i)=>({
    side:i%2?1:-1,spread:random()*1.5-.75,offset:random()*1.28-.64,
    speed:.77+.39*random(),height:1.02+random()*1.06,size:.074+random()*.096,
    spin:random()*6.28,delay:random()*.016
  }))
  const palette=[0xf81753,0xffb20b,0xffdde1,0xff704c,0xff446a,0xffdb46]
  for(let i=0;i<petals.count;i++)petals.setColorAt(i,new T.Color(palette[i%palette.length]))
  const dummy=new T.Object3D()
  const fallen=new T.InstancedMesh(geo,petals.material,7*54)
  fallen.name='Petals on the mandap'
  fallen.frustumCulled=false
  const floor=new T.Object3D()
  for(let i=0;i<fallen.count;i++){
    const a=random()*2*PI,r=1.27+random()*1.18
    floor.position.set(sin(a)*r,.646+random()*.012,-26+cos(a)*r)
    floor.rotation.set(-PI/2,0,random()*PI)
    floor.scale.set(.09,.105,.03);floor.updateMatrix()
    fallen.setMatrixAt(i,floor.matrix)
    fallen.setColorAt(i,new T.Color(palette[i%palette.length]))
  }
  assembly.add(fallen)
  return (journey,settle)=>{
    fallen.count=Math.floor(journey*7*54)
    // A pure function of scroll distance so seeking and replay produce the same pose.
    const time=journey*7+settle*.22
    let active=0
    for(const {origin,gesture,head,start,priest} of people){
      const cycle=Math.min(6,Math.floor(time-start+.09))
      const elapsed=time-(cycle+start)
      const lift=cycle<0?0:ease((elapsed+.09)/.09)*(1-ease((elapsed-.018)/.107))
      gesture(lift)
      head.rotation.y=.18*sin(2*PI*time+start)
      head.rotation.x=(priest?.085:.03)+.061*cos(4*PI*time)-.12*lift
      if(cycle<0||elapsed<0||elapsed>.33)continue
      for(const f of flakes){
        const duration=.254*f.speed
        const t=(elapsed-f.delay)/duration
        if(t<0||t>=1)continue
        // Predict the recipient's position while the petals are falling.
        const meeting=Math.min(7,cycle+start+f.delay+duration*.7)
        const angle=PI+f.side*.72-2*PI*meeting
        const reach=1-(1-t)**2.45
        const height=f.height+(priest?.35:0)
        dummy.position.set(
          T.MathUtils.lerp(origin.x,1.84*sin(angle)+f.spread,reach)+.11*sin(12*t+f.spin)*t,
          T.MathUtils.lerp(origin.y,.68,t)+4*height*t*(1-t),
          T.MathUtils.lerp(origin.z,-26+1.84*cos(angle)+f.offset,reach)+.13*sin(8*t+f.spin)*t)
        dummy.rotation.set(f.spin+t*13,t*10+f.spin,t*7)
        dummy.scale.setScalar(f.size*ease(t*14)*ease((1-t)*10))
        dummy.updateMatrix();petals.setMatrixAt(active++,dummy.matrix)
      }
    }
    petals.count=active
    petals.instanceMatrix.needsUpdate=true
  }
}


