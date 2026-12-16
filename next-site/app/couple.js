import {sculpt,dress} from './tailoring.js'
import * as T from 'three'

// Miniature figures face local +Z. The floor is y=0 in each walking rig.
const {PI,sin,cos}=Math

const ease=x=>{x=T.MathUtils.clamp(x,0,1);return x*x*(3-2*x)}
const silk=0xa6082d,wine=0x660823,ivory=0xffedca,gold=0xffbf48,hair=0x211217
const ruby=0xcf1032,pearl=0xfff9dc,green=0x08755e
const radius=1.84,steps=20

export function createCouple(scene,shadowMaterial){
  const loader=new T.TextureLoader()
  const faces=loader.load('/faces.webp'),brocade=loader.load('/brocade.webp')
  faces.colorSpace=brocade.colorSpace=T.SRGBColorSpace
  brocade.anisotropy=4
  const sphere=new T.SphereGeometry(1,20,16)
  const bead=new T.SphereGeometry(1,8,6)
  const matte=new T.MeshStandardMaterial({roughness:.68})
  const jewel=new T.MeshStandardMaterial({metalness:.42,roughness:.24,emissive:0x572603})
  const batches=new Map()
  const dummy=new T.Object3D()
  function group(parent,x=0,y=0,z=0){
    const node=new T.Group()
    node.position.set(x,y,z);parent.add(node);return node
  }
  function piece(node,geo,color,x,y,z,w,h,d,angle=0,tilt=0){
    const material=color===gold?jewel:matte
    const key=[node.id,geo.id,material.id].join('/')
    if(!batches.has(key))batches.set(key,{node,geo,material,items:[]})
    dummy.position.set(x,y,z);dummy.rotation.set(tilt,0,angle)
    dummy.scale.set(w,h,d);dummy.updateMatrix()
    batches.get(key).items.push([dummy.matrix.clone(),new T.Color(color)])
  }
  const oval=(node,color,x,y,z,w,h=w,d=w,a=0,b=0)=>piece(node,w<.044?bead:sphere,color,x,y,z,w,h,d,a,b)
  function cloth(node,color,top,bottom,y,h,depth=1,pleat=0){
    const geo=new T.CylinderGeometry(top,bottom,h,72,4)
    const pos=geo.attributes.position
    for(let i=0;i<pos.count;i++){
      const scale=1+pleat*cos(18*Math.atan2(pos.getX(i),pos.getZ(i)))
      pos.setXYZ(i,pos.getX(i)*scale,pos.getY(i),pos.getZ(i)*scale)
    }
    geo.computeVertexNormals()
    piece(node,geo,color,0,y,0,1,1,depth)
  }
  function figure(bride){
    const skin=bride?0xc48762:0xa46847, outfit=bride?silk:ivory
    const root=group(scene),body=group(root),head=group(body,0,2.1,.012)
    if(bride)root.scale.setScalar(.955)
    const shadow=new T.Mesh(new T.PlaneGeometry(2.2,1.65),shadowMaterial.clone())
    shadow.material.color.setHex(0x4b1821)
    shadow.rotation.x=-PI/2;shadow.position.y=.012;root.add(shadow)
    const arms=[],legs=[]
    oval(body,skin,0,1.877,.012,.099,.217,.104)
    dress(body,brocade,bride,[[1.83,.111,.113],[1.787,.265,.133],[1.69,.29,.164],[1.596,.265,.189,.014],[1.41,.224,.152],[1.24,.212,.15],[1.17,.239,.166]],2,.008)
    cloth(body,gold,.225,.237,1.212,.037,.77)
    const skirt=group(body,0,1.2)
    if(bride){
      dress(skirt,brocade,true,[[.01,.228,.173],[-.11,.277,.215],[-.33,.33,.297],[-.69,.436,.404],[-1.12,.581,.526]],4,.057)
      oval(body,silk,.015,1.485,.19,.069,.385,.028,-.67)
      oval(body,gold,.055,1.501,.214,.009,.363,.011,-.67)
    }else{
      dress(skirt,brocade,false,[[.018,.238,.169],[-.15,.26,.19],[-.52,.314,.272],[-.59,.337,.294]],2,.008)
      cloth(body,ivory,.125,.127,1.822,.092)
      for(let k=0;k<9;k++)oval(body,gold,0,1.78-k*.082,.195,.012)
      for(const side of [-1,1]){
        oval(body,wine,side*.19,1.31,.171,.063,.51,.039,side*.085)
        oval(body,gold,side*.218,.89,.174,.061,.013,.048)
      }
    }
    // Floral varmala, necklace and collar.
    for(let i=0;i<=42;i++){
      const a=i*PI/42
      const x=.192*cos(a),y=1.79-.65*sin(a),z=.113+.158*Math.sqrt(sin(a))
      for(let k=0;k<4;k++){
        const b=k*PI*.5+i
        oval(body,i%10<4?ruby:pearl,x+.023*cos(b),y,z+.024*sin(b),.025)
      }
    }
    if(bride){
      for(let i=0;i<23;i++){
        const a=i*PI/22
        oval(body,gold,.122*cos(a),1.814-.18*sin(a),.115+.101*sin(a),.014)
      }
      oval(body,green,0,1.622,.224,.024,.035,.013)
    }
    sculpt(head,bride,faces)
    oval(head,hair,0,.045,-.075,.134,.164,.129)
    for(const s of [-1,1]){
      oval(head,skin,s*.123,-.027,.001,.023,.047,.034)
      if(bride){
        oval(head,gold,s*.138,-.088,.031,.022,.04,.022)
        oval(head,green,s*.138,-.125,.031,.013)
      }
      
    const shoulder=group(body,s*.27,1.695,0)
      shoulder.rotation.z=s*.108
      oval(shoulder,outfit,0,-.139,0,.088,.227,.087)
      oval(shoulder,gold,0,-.305,0,.082,.014,.081)
      const elbow=group(shoulder,0,-.338,0)
      elbow.rotation.x=-.61
      oval(elbow,bride?skin:ivory,0,-.14,0,.062,.195,.067)
      for(let i=0;i<5;i++)oval(elbow,i%2&&bride?ruby:gold,0,-.226-i*.019,0,.078,.013,.08)
      oval(elbow,skin,0,-.354,.009,.046,.068,.051)
      for(let j=0;j<4;j++)oval(elbow,skin,0,-.413,.046-.024*j,.014,.065-.005*j,.014,0,.11)
      oval(elbow,skin,-s*.036,-.359,.047,.019,.05,.019,-s*.3)
    arms.push(shoulder)
      const hip=group(root,s*.11,1.044,0)
      const knee=group(hip,0,-.5,0)
      oval(hip,outfit,0,-.245,0,.111,.305,.112)
      cloth(knee,outfit,.103,.074,-.225,.47)
      oval(knee,outfit,0,-.204,0,.095,.27,.096)
      oval(knee,outfit,0,0,0,.085)
      const foot=group(knee,0,-.5,0)
      oval(foot,skin,0,0,.062,.081,.055,.153)
      legs.push({hip,knee,foot})
    }
    let veil
    if(bride){
      oval(head,hair,0,.012,-.166,.116,.103,.106)
      oval(head,gold,0,.082,.154,.02,.03,.011)
      oval(head,ruby,0,.081,.166,.012)
      for(let i=0;i<=10;i++)oval(head,gold,0,.1+.008*i,.149-.00059*i*i,.006)
      const ring=new T.Mesh(new T.TorusGeometry(.038,.0026,6,30),new T.MeshStandardMaterial({color:gold}))
      ring.position.set(.059,-.096,.164)
      head.add(ring)
      
    // Draped dupatta has a curved, gold-edged hem and a separate pivot.
      veil=group(body,0,2.1,0)
      const fabric=new T.PlaneGeometry(1,1,32,32)
      const pos=fabric.attributes.position
      for(let i=0;i<pos.count;i++){
        const a=pos.getX(i)*3.85,t=.5-pos.getY(i),r=.151+.177*ease(t*3)+.21*t*t+.009*cos(a*12)
        const x=r*sin(a),z=-r*cos(a)-.14*t
        const y=.213-2.03*t-.17*(1-Math.cos(a))*(1-t)
        pos.setXYZ(i,x,y,z)
        if(i%33===0||i%33===32||i<33||i>=1056)oval(veil,gold,x,y,z,.017)
        fabric.attributes.uv.setXY(i,.505+.49*(i%33)/32,1-t)
      }
      fabric.computeVertexNormals()
      veil.add(new T.Mesh(fabric,new T.MeshStandardMaterial({map:brocade,side:T.DoubleSide,transparent:true,opacity:.87})))
      oval(head,silk,0,.17,-.045,.149,.066,.169)
    }else{
      oval(head,ivory,0,.167,-.019,.18,.121,.207)
      for(let i=0;i<6;i++){
        oval(head,i===1?gold:ivory,0,.108+i*.024,-.011,.179,.048,.204,i%2?.19:-.16)
      }
      oval(head,gold,0,.144,.194,.029,.041,.014)
      oval(head,green,0,.145,.207,.018,.026,.01)
      oval(head,pearl,.038,.242,.154,.02,.09,.018,-.44)
      oval(head,wine,-.109,-.008,-.153,.042,.239,.041,-.19)
    }
    
    return function pose(progress,settle){
      const angle=PI+(bride?.72:-.72)+2*PI*(7-progress)
      root.position.set(radius*sin(angle),.638,-26+radius*cos(angle))
      const turn=bride?-1:1
      root.rotation.y=angle-PI/2+settle*((bride?.4:-.4)-(PI/2-turn*.72))
      const stride=progress*steps+(bride?.5:0)
      const swing=sin(PI*stride),weight=ease(progress*2)*ease((7-progress)*2)
      body.position.y=.024*weight*cos(2*PI*stride)
      body.rotation.y=swing*.065*weight
      skirt.rotation.z=.041*swing*weight
      head.rotation.y=-.12*(1-settle)-turn*.11*settle
      head.rotation.x=.022+.027*weight*sin(stride*PI*2)
      if(veil)veil.rotation.z=-.046*swing*weight
      arms.forEach((arm,i)=>arm.rotation.x=-.10+(i?1:-1)*swing*.21*weight)
      // Foot plants during stance. The opposite leg lifts and swings through.
      legs.forEach(({hip,knee,foot},i)=>{
        const t=(stride+i)%2
        const z=(t<1?.5-t:ease(t-1)-.5)*2*PI*radius/steps*weight
        const drop=.976-(t<1?0:.123*sin(PI*(t-1)))*weight
        const bend=Math.acos(Math.min(1,Math.hypot(z,drop)))
        hip.rotation.x=-Math.atan2(z,drop)-bend
        knee.rotation.x=2*bend
        foot.rotation.x=-hip.rotation.x-knee.rotation.x
        hip.position.y=.058+drop+(t<1?0:.123*sin(PI*(t-1)))*weight
      })
    }
  }
  const bride=figure(true),groom=figure(false)
  for(const {node,geo,material,items} of batches.values()){
    const batch=new T.InstancedMesh(geo,material,items.length)
    items.forEach(([matrix,color],i)=>{batch.setMatrixAt(i,matrix);batch.setColorAt(i,color)})
    node.add(batch)
  }
  return (t,end)=>{
    const progress=7*t
    bride(progress,end)
    groom(progress,end)
  }
}



