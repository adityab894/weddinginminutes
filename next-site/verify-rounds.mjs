import assert from 'node:assert/strict'
import * as T from 'three'
import { createCouple } from './app/couple.js'

// Isolate kinematics from image loading and WebGL.
const scene=new T.Scene()
const original=T.TextureLoader.prototype.load
T.TextureLoader.prototype.load=()=>new T.Texture()
const pose=createCouple(scene,new T.MeshBasicMaterial())
T.TextureLoader.prototype.load=original
assert.equal(scene.children.length,2)
for(const direction of [1,-1]){
  const total=[0,0],previous=[]
  for(let k=0;k<=1400;k++){
    const t=direction===1?k/1400:1-k/1400
    pose(t,0)
    scene.children.forEach(({position:{x,z}},i)=>{
      assert(Math.abs(Math.hypot(x,z+26)-1.84)<1e-6)
      const theta=Math.atan2(x,z+26)
      if(k){
        const d=previous[i]-theta
        total[i]+=Math.atan2(Math.sin(d),Math.cos(d))/(2*Math.PI)
      }
      previous[i]=theta
    })
  }
  for(const turns of total)assert(Math.abs(turns-7*direction)<1e-6)
  console.log('Bride and groom turns:',total)
}
