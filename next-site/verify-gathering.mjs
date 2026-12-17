import assert from 'node:assert/strict'
import * as T from 'three'
import {createGathering} from './app/gathering.js'

const scene=new T.Scene()
const original=T.TextureLoader.prototype.load
T.TextureLoader.prototype.load=()=>new T.Texture()
const noop=()=>{}
const pose=createGathering(scene,{use:noop,ball:noop,box:noop,rod:noop,shade:new T.MeshBasicMaterial()})
T.TextureLoader.prototype.load=original
const people=scene.children[0].children.filter(o=>o.isGroup)
const airborne=scene.getObjectByName('Rose and marigold shower')
const landed=scene.getObjectByName('Petals on the mandap')
assert.equal(people.length,7)
function sample(t){
  pose(Math.min(1,t/7),Math.max(0,t-7)/.22)
  return [...airborne.instanceMatrix.array.slice(0,16*airborne.count),landed.count]
}
const midway=sample(3.49)
const visits=people.map(()=>0)
const raised=people.map(()=>false)
for(let k=0;k<=722;k++){
  sample(k/100)
  people.forEach((person,i)=>{
    const arm=person.children.find(o=>o.isGroup).children.find(o=>o.isGroup&&o.position.x<0)
    const up=arm.rotation.x < -1.8
    if(up&&!raised[i]){
      visits[i]++
      sample(k/100+.06)
      assert(airborne.count>0)
      sample(k/100)
    }
    raised[i]=up
  })
}
assert.deepEqual(visits,Array(7).fill(7))
assert.equal(airborne.count,0)
assert.equal(landed.count,378)
assert.deepEqual(sample(3.49),midway)
sample(0)
assert.equal(landed.count,0)
console.log('Seven throws per participant and reversible petal positions confirmed.')

