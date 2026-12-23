'use client'

import {useEffect, useRef, useState} from 'react'
import {collections,moments} from './collections'
import {Social,whatsappNumber} from './Social'
import Reels,{reels} from './Reels'
import {cultures,destinations} from './catalogue'

export function Arrow({back=false}){
  return <svg aria-hidden="true" width="22" height="16" viewBox="0 0 24 16" fill="none" stroke="currentColor" strokeWidth="1.4" style={{rotate:back?'180deg':'0deg'}}><path d="M1 8H22M15 1l7 7-7 7"/></svg>
}
function Play(){
  return <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true"><path d="M2 1.9q0-1 1-.4l10 6q.8.5 0 1l-10 6q-1 .6-1-.4Z"/></svg>
}
export function Logo(){
  return <a href="/" className="brand" aria-label="Wedding in Minutes home">
    <svg width="48" height="50" viewBox="0 0 56 54" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true">
      <path d="M28 47Q6 31 28 7Q50 31 28 47ZM28 47Q5 45 6 16Q26 21 28 47ZM28 47Q51 45 50 16Q30 21 28 47ZM28 47Q8 52 1 29Q15 31 28 47ZM28 47Q48 52 55 29Q41 31 28 47Z"/>
      <path d="m28 18 2.8 8-2.8 8-2.8-8Z" fill="currentColor"/><circle cx="28" cy="2" r="1" fill="currentColor"/>
    </svg>
    <span>Wedding<small>IN MINUTES</small></span>
  </a>
}
const links=[['services','What we do'],['stories','Reel ideas'],['destinations','Destinations'],['packages','Packages'],['about','About us']]
export function Header({active}){
  const [open,setOpen]=useState(false)
  const [solid,setSolid]=useState(false)
  useEffect(()=>{
    if(!window.IntersectionObserver)return
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    const blocks=document.querySelectorAll('.section > :is(h2,.line,.eyebrow,.btn,article,.row), .cards > *, .gallery > .moment, .split > *, .faq details, .prose > p, footer > div')
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){
        entry.target.classList.remove('awaiting')
        observer.unobserve(entry.target)
      }
    },{rootMargin:'0px 0px -4% 0px'})
    function reset(){
      observer.disconnect()
      blocks.forEach(block=>block.classList.remove('awaiting'))
    }
    function setup(){
      reset()
      if(motion.matches)return
      const below=Array.from(blocks).filter(block=>block.getBoundingClientRect().top>=window.innerHeight)
      below.forEach(block=>{
        block.classList.add('awaiting')
        observer.observe(block)
      })
    }
    setup()
    motion.addEventListener('change',setup)
    return ()=>{reset();motion.removeEventListener('change',setup)}
  },[active])
  useEffect(()=>{
    const onScroll=()=>setSolid(window.scrollY>28)
    const onKey=e=>{if(e.key==='Escape')setOpen(false)}
    onScroll()
    window.addEventListener('scroll',onScroll,{passive:true})
    window.addEventListener('keydown',onKey)
    return ()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('keydown',onKey)}
  },[])
  return <header className={(solid?'solid ':'')+(open?'open':'')}>
    <Logo/>
    <nav id="menu">{links.map(([id,text])=><a key={id} aria-current={active===id?'page':undefined} href={'/'+id}>{text}</a>)}</nav>
    <a className="topCta" href="/contact">Enquire now <span>↗</span></a>
    <button className="toggle" onClick={()=>setOpen(!open)} aria-label="Menu" aria-controls="menu" aria-expanded={open}>{open?'×':'☰'}</button>
  </header>
}
const clips=new Set(['turmeric','bangles','veil','vows'])
function Preview({start=0,children,className}){
  const dialog=useRef(null)
  const [index,setIndex]=useState(start)
  const [running,setRunning]=useState(false)
  const [open,setOpen]=useState(false)
  const player=useRef(null)
  const [title,image,cat,heading,caption]=moments[index]
  function move(dir){setIndex(i=>(i+dir+moments.length)%moments.length)}
  useEffect(()=>{
    if(!open)return
    if(clips.has(image)){
      const video=player.current
      if(!running)video.pause()
      else video.play().catch(e=>{if(e.name!=='AbortError')setRunning(false)})
      return
    }
    if(!running)return
    const timer=setTimeout(()=>move(1),4800)
    return ()=>clearTimeout(timer)
  },[running,index,open,image])
  function show(){
    setOpen(true)
    setIndex(start)
    dialog.current.showModal()
    setRunning(clips.has(moments[start][1])||!matchMedia('(prefers-reduced-motion: reduce)').matches)
  }
  return <>
    <button className={className} onClick={show}>{children}</button>
    <dialog ref={dialog} aria-label="Reel concepts" onClose={()=>{setOpen(false);setRunning(false)}} onKeyDown={e=>{
      if(e.key==='ArrowRight')move(1)
      if(e.key==='ArrowLeft')move(-1)
    }}>
      {open&&(clips.has(image)?<video key={image} ref={player} className="frame" muted playsInline
        aria-label={title} src={'/'+image+'.mp4'} poster={'/'+image+'.webp'} onEnded={()=>setRunning(false)}/>:
        <img key={image} className={'frame '+image} src={'/'+image+'.webp'} alt={title}/> )}
      <div className="viewerHead"><small>{clips.has(image)?'Wedding film':'Reel concept'} · {index+1} / {moments.length}</small><button aria-label="Close" onClick={()=>dialog.current.close()}>×</button></div>
      <div className="viewerBody">
        <h3>{heading}</h3><p>{caption}</p>
        <div className="viewerActions"><button aria-label="Previous idea" onClick={()=>move(-1)}><Arrow back/></button><button onClick={()=>setRunning(!running)}>{running?'Pause':'Play'}</button><button aria-label="Next idea" onClick={()=>move(1)}><Arrow/></button><a href={'/contact?idea='+encodeURIComponent(title)}>Save to brief ↗</a></div>
        <small>{clips.has(image)?'Wedding footage · Pexels':'Illustrative still · AI-generated'}</small>
      </div>
    </dialog>
  </>
}
export function Hero(){
  const [index,setIndex]=useState(0)
  const [paused,setPaused]=useState(true)
  const [visible,setVisible]=useState(false)
  const [watching,setWatching]=useState(false)
  const hero=useRef(null)
  const viewer=useRef(null)
  const touch=useRef(null)
  function move(dir){setIndex(i=>(i+dir+reels.length)%reels.length)}
  const {title,id}=reels[index]
  function watch(){setWatching(true);viewer.current.showModal()}
  useEffect(()=>{
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    const preferences=()=>setPaused(motion.matches||!!navigator.connection?.saveData)
    preferences()
    motion.addEventListener('change',preferences)
    let inFrame=true
    const sync=()=>setVisible(inFrame&&!document.hidden)
    const observer=new IntersectionObserver(([entry])=>{
      inFrame=entry.intersectionRatio>=.12
      sync()
    },{threshold:.12})
    observer.observe(hero.current)
    document.addEventListener('visibilitychange',sync)
    return ()=>{
      observer.disconnect()
      document.removeEventListener('visibilitychange',sync)
      motion.removeEventListener('change',preferences)
    }
  },[])
  function swipe(e){
    const start=touch.current
    touch.current=null
    if(!start||e.target.closest('video'))return
    const dx=start.clientX-e.changedTouches[0].clientX
    const dy=start.clientY-e.changedTouches[0].clientY
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.4)move(Math.sign(dx))
  }
  return <section className="hero" ref={hero} aria-label="Indian wedding reels"
    onTouchStart={e=>{touch.current=e.touches.length===1?e.touches[0]:null}} onTouchEnd={swipe}>
    <Reels index={index} running={!paused&&visible&&!watching}
      onAdvance={()=>setIndex((index+1)%reels.length)} onBlocked={setPaused}/>
    <div className="heroText">
      <small className="eyebrow">Wedding content &amp; social media</small>
      <h1>Your wedding,<br/><em>shared in minutes.</em></h1>
      <p>We film your rituals, make reels with your friends and manage your social accounts while you celebrate.</p>
      <div className="heroActions"><a className="btn" href="/packages">Explore packages <Arrow/></a>
      </div>
    </div>
    <div className="heroFoot">
      <a className="scroll" href="#reels">Scroll to explore <span>↓</span></a>
      <button className="place" onClick={watch} aria-label={'Watch '+title} aria-haspopup="dialog" aria-controls="wedding-films">
        <svg width="18" height="17" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><rect x="1" y="1" width="18" height="16" rx="2"/><path d="M5 1v16M15 1v16M1 6h4M1 12h4M15 6h4M15 12h4M5 9h10"/></svg>
        <span key={id}>{title}</span>
      </button>
    </div>
    <dialog id="wedding-films" className="screening" ref={viewer} aria-label="Indian wedding films" closedby="any"
      onClose={()=>setWatching(false)}
      onKeyDown={e=>{
        if(e.target.tagName==='VIDEO'||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
        switch(e.key){
          case 'ArrowRight': move(1); break
          case 'ArrowLeft': move(-1); break
          case 'Home': setIndex(0); break
          case 'End': setIndex(reels.length-1); break
          default: return
        }
        e.preventDefault()
      }}>
      <div className="viewerHead"><small>Wedding reel · 0{index+1} / 0{reels.length}</small>
        <button aria-label="Close" onClick={()=>viewer.current.close()}>×</button>
      </div>
      {watching&&<Reels viewer index={index} running/>}
      <div className="viewerActions">
        <button aria-label="Previous reel" onClick={()=>move(-1)}><Arrow back/></button>
        <div aria-live="polite"><h3>{title}</h3><a className="originalReel" href="https://www.instagram.com/wedding_in_minutes/reel/Dg9LVxjo_YY/" target="_blank" rel="noopener noreferrer">Full reel on Instagram ↗</a></div>
        <button aria-label="Next reel" onClick={()=>move(1)}><Arrow/></button>
      </div>
    </dialog>
  </section>
}
export function Gallery({full=false}){
  const [filter,setFilter]=useState('All')
  return <section className="section" id="reels">
    <small className="eyebrow">Reel ideas</small>
    <div className="line"><h2>{full?'From family rituals':'The little moments'} <em>{full?'to dance trends.':'between the vows.'}</em></h2>{!full&&<a className="inline" href="/stories">All reel ideas <Arrow/></a>}</div>
    {full&&<div className="filters">{['All','Traditions','Trends','Candids'].map(x=><button key={x} aria-pressed={filter===x} onClick={()=>setFilter(x)}>{x}</button>)}</div>}
    <div className="gallery" onPointerMove={e=>{
      const card=e.target.closest('.moment')
      if(e.pointerType!=='mouse'||!card)return
      const b=card.getBoundingClientRect()
      card.style.setProperty('--tiltX',((.5-(e.clientY-b.top)/b.height)*12)+'deg')
      card.style.setProperty('--tiltY',(((e.clientX-b.left)/b.width-.5)*15)+'deg')
    }}>{moments.slice(0,full?8:4).map(([title,pic,type],i)=>(filter==='All'||type===filter)&&<Preview key={title} className="moment" start={i}>
      <img loading="lazy" className={pic} alt="" src={'/'+pic+'.webp'}/><i><Play/></i><span>{title}</span></Preview>)}</div>
    {full&&<p className="fine">The gallery pairs wedding footage with illustrated reel ideas.</p>}
  </section>
}
export function Traditions(){
  const [region,choose]=useState('All')
  return <><div className="filters">{['All','North','South','East','West','Across India'].map(r=><button key={r} aria-pressed={region===r} onClick={()=>choose(r)}>{r}</button>)}</div>
    {cultures.map(([title,r],i)=>(region==='All'||region===r||r==='Across India')&&<a key={title} className="row" href={'/tradition-'+i}>{title}<Arrow/></a>)}</>
}
export function Enquiry({partner=false}){
  const [selected,setSelected]=useState('')
  const [status,setStatus]=useState('')
  const [busy,setBusy]=useState(false)
  const [brief,setBrief]=useState('')
  const [phone,setPhone]=useState('')
  const [delivered,setDelivered]=useState(false)
  const form=useRef(null),id=useRef(null)
  useEffect(()=>{
    id.current=crypto.randomUUID()
    const q=new URLSearchParams(location.search)
    const data=form.current.elements
    setPhone(document.body.dataset.phone||whatsappNumber)
    if(partner)return
    const ctx=q.get('for')
    if(destinations.some(([place])=>place===ctx))data.city.value=ctx
    if(cultures.some(([name])=>name===ctx))data.traditions.value=ctx
    if(ctx==='Engagement')data.event.value=ctx
    if(q.get('idea'))data.inspiration.value=q.get('idea')
    const initial=q.get('package')
    if(initial&&collections.find(c=>c.name===initial))setSelected(initial)
    data.source.value=location.pathname
  },[partner])
  async function save(e){
    e.preventDefault()
    if(busy||delivered)return
    const fields=[...new FormData(form.current)]
    const data=Object.fromEntries(fields)
    if(!/^\+?\d{8,15}$/.test(data.phone.replace(/[ ()-]/g,'')))return setStatus('Please enter a phone number with 8 to 15 digits.')
    if(!data.name.trim())return setStatus('Please enter your name.')
    if(partner&&!data.business.trim())return setStatus('Please enter your business and speciality.')
    setStatus('')
    setBusy(true)
    const message=fields.filter(([key,value])=>value&&!['source','consent','phone'].includes(key)).map(([key,value])=>key+' — '+value).join('\n')
    try{
      const r=await fetch('/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:id.current,fields})})
      if(r.status===429)return setStatus('Please wait a minute before trying again, or message us on WhatsApp.')
      if(r.status===400)return setStatus('Please check your details and consent, then try again.')
      if(r.status!==204)throw new Error()
      setBrief(message);setDelivered(true)
      setStatus(partner?'Thank you. Your partnership enquiry has been sent.':'Thank you. Your enquiry has been sent. Your date is still subject to availability.')
    }catch{setStatus('We couldn’t confirm delivery. Please try again or message us on WhatsApp.')}
    finally{setBusy(false)}
  }
  const choice=collections.find(c=>c.name===selected)
  return <section className="section contact"><div><small className="eyebrow">{partner?'Collaborate':'Your wedding brief'}</small>
    <h2>{partner?'Work with us':'What should we capture?'}</h2>
    <p>{partner?'Tell us about your work and the shoot you have in mind.':'Choose a starting point and adjust the details. Tell us about the traditions that matter to you, even the ones that happen before the guests arrive.'}</p>
    <p className="fine">We’ll use your WhatsApp number to discuss your enquiry. Please leave out passwords and account details.</p>
    <Social/>
  </div>
  <div>
    <form ref={form} onSubmit={save} hidden={delivered}>
      <input type="hidden" name="source" defaultValue={partner?'partners':'/contact'}/>
      <input hidden tabIndex={-1} autoComplete="off" name="website"/>
      <label>Your name<input name="name" required autoComplete="name" maxLength="90"/></label>
      <label>WhatsApp number<input type="tel" name="phone" required autoComplete="tel" placeholder="+91"/></label>
      {partner?<label>Business and speciality<input name="business" required/></label>:<>
        <label>Event<select name="event"><option>Wedding</option><option>Engagement</option><option>Wedding and engagement</option></select></label>
        <label>Wedding or event month<input type="month" name="month" required/></label>
        <label>City or destination<input name="city" placeholder="Udaipur, Jaipur, Kerala…"/></label>
        <label>Culture and traditions<input name="traditions" placeholder="Tell us about both families"/></label>
        <label className="wide">Package<select name="package" value={selected} onChange={e=>setSelected(e.target.value)}><option value="">Create a custom package</option>{collections.map(c=><option key={c.name}>{c.name}</option>)}</select></label>
        <div key={selected} className="wide">
          <fieldset><legend>What would you like us to create?</legend>{['Ritual reels','Trend reels','Candid clips','Stories','Social account management'].map(v=><label key={v}><input type="checkbox" name="content" value={v} defaultChecked={choice?.work.includes(v)}/>{v}</label>)}</fieldset>
        </div>
        <label>Publishing preference<select name="publishing"><option>Let’s discuss</option><option>Post after I approve</option><option>Post after my family approves</option><option>Send me the edits only</option></select></label>
        <label>First reel you’d like<input name="inspiration" placeholder="A ritual, a trend, a surprise…"/></label>
      </>}
      <label className="wide">Anything else?<textarea name="message" rows="3" maxLength="2400" placeholder="Special moments, dates, ideas or privacy requests"/></label>
      <label className="wide consent"><input type="checkbox" required name="consent"/>I agree to the use of my details for this enquiry. <a href="/policies">Privacy</a></label>
      <button className="btn" disabled={busy}>{busy?'Sending…':'Send enquiry'} <Arrow/></button>
    </form>
    <p role="status">{status}</p>
    {delivered&&<><pre>{brief}</pre><div className="filters"><button onClick={()=>{id.current=crypto.randomUUID();setDelivered(false);setStatus('')}}>Send another enquiry</button>
      <button onClick={async()=>{try{await navigator.clipboard.writeText(brief);setStatus('Brief copied.')}catch{setStatus('Select the text above to copy it.')}}}>Copy brief</button>
      {phone&&<a className="btn" href={'https://wa.me/'+phone+'?text='+encodeURIComponent(brief)}>Share on WhatsApp</a>}</div></>}
  </div></section>
}
