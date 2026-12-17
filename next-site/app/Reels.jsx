'use client'

import {useEffect,useRef,useState} from 'react'

export const reels=[
  {id:'celebration',title:'The celebration',alt:'A groom lifts his smiling bride in front of a red and gold backdrop'},
  {id:'portrait',title:'The bride',alt:'A bride wearing jasmine flowers turns beside a carved pillar'},
  {id:'ritual',title:'The ceremony',alt:'A couple wearing flower garlands join hands during a wedding ritual'}
]
const fadeMs=1000

// Keep the previous player opaque and playing until the incoming clip has a
// decoded frame and has completely covered it. This also covers slow seeks.
export default function Reels({index,running,viewer=false,onAdvance,onBlocked,bar}){
  const videos=useRef([])
  const [front,setFront]=useState(index)
  const [outgoing,setOutgoing]=useState(null)
  const [error,setError]=useState(null)
  const [started,setStarted]=useState(false)
  const next=(front+1)%reels.length
  useEffect(()=>{
    const v=videos.current[index]
    let cancelled=false
    let frame
    function show(){
      if(cancelled)return
      if(index!==front){
        setOutgoing(front)
        setFront(index)
      }
    }
    if(!running){
      show()
    }else{
      v.muted=true
      v.play().then(()=>{
        if(cancelled)return
        setStarted(true)
        setError(null)
        if(index===front)return
        if(v.requestVideoFrameCallback)frame=v.requestVideoFrameCallback(show)
        else show()
      }).catch(e=>{
        if(cancelled||e.name==='AbortError')return
        if(e.name!=='NotAllowedError')setError(index)
        show()
        onBlocked?.(true)
      })
    }
    return ()=>{
      cancelled=true
      if(frame!==undefined)v.cancelVideoFrameCallback(frame)
    }
  },[index,running,front,onBlocked])

  useEffect(()=>{
    if(outgoing===null)return
    const delay=matchMedia('(prefers-reduced-motion: reduce)').matches?0:fadeMs
    const timer=setTimeout(()=>setOutgoing(null),delay)
    return ()=>clearTimeout(timer)
  },[outgoing])

  useEffect(()=>{
    videos.current.forEach((v,i)=>{
      const hidden=i!==front&&i!==outgoing&&i!==index
      if(hidden||!running)v.pause()
      if(hidden&&v.currentTime>0)v.currentTime=0
    })
  },[front,outgoing,index,running])

  function update(i,v){
    if(i!==index||i!==front||!v.duration)return
    if(bar?.current)bar.current.style.transform='scaleX('+v.currentTime/v.duration+')'
    if(onAdvance&&running&&!v.paused&&v.duration-v.currentTime<=fadeMs/1000+.16)onAdvance()
  }
  return <div className={viewer?'projection':'cinema'} style={{'--fade':fadeMs+'ms'}}>
    {reels.map(({id,alt},i)=>{
      const active=i===front
      const controls=viewer&&active
      return <div className={'shot '+id+(active?' live':i===outgoing?' outgoing':'')} key={id}
        aria-hidden={!active} data-reel={id}>
        <video ref={v=>{videos.current[i]=v}} src={'/'+id+'.mp4'} poster={'/'+id+'.webp'}
          muted playsInline controls={controls} tabIndex={controls?0:-1} aria-label={alt}
          preload={started&&running&&i===next&&!navigator.connection?.saveData?'auto':'none'}
          onTimeUpdate={e=>update(i,e.currentTarget)}
          onEnded={()=>{if(active&&running&&index===i)onAdvance?.()}}/>
        {viewer&&active&&error===i&&<p role="status">This reel is unavailable. Try the next one.</p>}
      </div>
    })}
  </div>
}
