import * as T from 'three'

// Cross sections in the coordinate system of the paired 700 x 350 portrait reference.
// Width, anterior depth and posterior depth vary independently through the jaw.
const rings=[
  [0,1,0,0],[15,55,60,67],[40,85,87,105],[78,103,106,119],
  [115,105,111,126],[152,101,109,125],[188,100,113,119],
  [216,96,112,102],[246,91,112,78],[272,84,106,50],
  [293,68,103,9],[312,47,99,-43],[324,22,91,-69],[328,1,83,-82]
]
const bump=(x,w)=>Math.exp(-x*x/(w*w))
export function sculpt(node,bride,texture,tile=null){
  const geo=new T.PlaneGeometry(1,1,80,64)
  const {position,uv}=geo.attributes
  for(let i=0;i<position.count;i++){
    const a=position.getX(i)*2*Math.PI,y=(.5-position.getY(i))*328
    const n=Math.max(1,rings.findIndex(r=>r[0]>=y))
    const l=rings[n-1],r=rings[n]
    const sample=j=>T.MathUtils.lerp(l[j],r[j],(y-l[0])/(r[0]-l[0]))
    const x=sample(1)*Math.sin(a),front=Math.cos(a)
    const middle=(sample(2)-sample(3))*.5
    let z=middle+(sample(2)-middle)*Math.sign(front)*Math.abs(front)**.72
    if(front>0){
      const eye=Math.abs(x)-44
      z+=front*(23*bump(x,13)*bump(y-181,43)+26*bump(x,17)*bump(y-209,14)
        +10*bump(Math.abs(x)-18,9)*bump(y-213,9)
        -8*bump(eye,26)*bump(y-161,14)+7*bump(eye,34)*bump(y-139,13)
        +10*bump(eye,29)*bump(y-198,25)+8*bump(x,30)*bump(y-251,11))
    }
    position.setXYZ(i,x*.00123,(161-y)*.00123,z*.00137)
    const v=bride?y*.962+7:y
    if(tile!==null){
      const width=[.683,.636,.686,.656,.65,.65,.68][tile]
      uv.setXY(i,((tile%4)*200+100+x*width)/800,1-(Math.floor(tile/4)*200+y*.59-3)/400)
    }else uv.setXY(i,((bride?526:185)+x*(bride?.969:.946))/700,1-v/350)
  }
  geo.computeVertexNormals()
  const surface=new T.MeshStandardMaterial({map:texture,roughness:.85,emissiveMap:texture,emissive:0x555555})
  node.add(new T.Mesh(geo,surface))
}

export function dress(node,texture,bride,profile,repeats=3,fold=.025){
  const geo=new T.PlaneGeometry(1,1,120,profile.length-1)
  const {position,uv}=geo.attributes
  for(let i=0;i<position.count;i++){
    const [y,w,d,offset=0]=profile[Math.floor(i/121)]
    const u=(i%121)/120,a=(u-.5)*2*Math.PI
    const scale=1+fold*Math.cos(20*a)
    position.setXYZ(i,w*Math.sin(a)*scale,y,d*Math.cos(a)*scale+offset)
    const part=(u*repeats)%2
    uv.setXY(i,(bride?.505:.004)+.49*Math.min(part,2-part),(y-profile.at(-1)[0])/(profile[0][0]-profile.at(-1)[0]))
  }
  geo.computeVertexNormals()
  node.add(new T.Mesh(geo,new T.MeshStandardMaterial({map:texture,side:T.DoubleSide,roughness:.68})))
}

