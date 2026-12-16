'use client'
import {useEffect} from 'react'

export default function Atmosphere({home}){
  useEffect(()=>{
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    if(motion.matches)return
    const abort=new AbortController()
    const {signal}=abort
    const hero=document.querySelector(home?'.hero':'.intro')
    let dispose
    if(hero)(home?import('./palace'):import('./petals')).then(({mount})=>{
      if(!signal.aborted)dispose=mount(hero,home)
    }).catch(console.warn) // Keep the CSS petals on unsupported devices.
    for(const card of document.querySelectorAll('.card')){
      card.addEventListener('pointermove',e=>{
        if(e.pointerType==='touch')return
        const rect=card.getBoundingClientRect()
        const x=(e.clientX-rect.left)/rect.width-.5
        const y=(e.clientY-rect.top)/rect.height-.5
        card.style.transform='perspective(850px) rotateY('+x*19+'deg) rotateX('+-y*16+'deg) scale(.97)'
        card.querySelector('img').style.transform='scale(1.13) translate('+(-x*8)+'%,'+(-y*8)+'%)'
      },{signal})
      card.addEventListener('pointerleave',()=>{
        card.style.transform=''
        card.querySelector('img').style.transform=''
      },{signal})
    }
    return ()=>{abort.abort();dispose?.()}
  },[home])
  return null
}

