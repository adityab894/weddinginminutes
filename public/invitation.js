const stage=$('.stage'), arch=$('.invitation'),hero=$('.hero')
if(!reduced){
  const tilt=(x,y)=>{
    arch.style.setProperty('--rx',y+'deg')
    arch.style.setProperty('--ry',x+'deg')
  }
  hero.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return
    const bounds=stage.getBoundingClientRect()
    const limit=v=>Math.max(-1,Math.min(1,v))
    tilt(10*limit((e.clientX-bounds.left)/bounds.width*2-1),-7*limit((e.clientY-bounds.top)/bounds.height*2-1))
  })
  hero.addEventListener('pointerleave',()=>tilt(0,0))
  let turn=0
  all('.controls button').forEach((button,i)=>button.addEventListener('click',()=>turn=i?1:-1,true))
  const roll=()=>{
    const d=turn||1
    arch.animate([{transform:'rotateY(0deg)'},{transform:'rotateY('+d*16+'deg) translateZ(36px)',offset:.38},{transform:'rotateY(0deg)'}],{duration:850,easing:'ease-in-out'})
    $('.halo').style.setProperty('--spin',current*22+'deg')
    turn=0
  }
  new MutationObserver(roll).observe($('#scene'),{attributes:true,attributeFilter:['src']})
  arch.animate([{transform:'rotateX(-14deg) rotateY(-20deg) translateZ(-100px)'},{transform:'rotateX(0) rotateY(0)'}],{duration:1150,easing:'cubic-bezier(.2,.6,.2,1)'})
  const petals=all('.petal')
  const monitor=new IntersectionObserver(([entry])=>petals.forEach(p=>p.style.animationPlayState=entry.isIntersecting?'running':'paused'))
  monitor.observe(stage)
}
const invite=document.createElement('dialog')
invite.id='invite'
invite.setAttribute('aria-label','Wedding invitation')
invite.innerHTML='<img alt=""><div class="caption"><div><h2></h2><span></span></div><a class="btn" href="contact.html">Plan my wedding →</a></div><div class="door"></div><div class="door right"></div><button class="close" aria-label="Close invitation">×</button>'
document.body.append(invite)
arch.onclick=()=>{
  const [photo,alt,event,start,end]=slides[current]
  $('#invite img').src=photo+'.webp'
  $('#invite img').alt=alt
  $('#invite h2').textContent=event
  $('#invite .caption span').textContent=start+' PM  ·  Reel delivered at '+end+' PM'
  invite.showModal()
  arch.setAttribute('aria-expanded','true')
}
$('#invite button').onclick=()=>invite.close()
invite.onclose=()=>arch.setAttribute('aria-expanded','false')

if(!reduced){
  const mobile=matchMedia('(max-width:760px)')
  const moveOnScroll=()=>{
    if(!mobile.matches || scrollY>hero.offsetHeight)return
    const progress=Math.min(1,scrollY/(stage.offsetHeight*.95))
    arch.style.setProperty('--rx',(-progress*13)+'deg')
    arch.style.setProperty('--ry',(progress*6)+'deg')
  }
  addEventListener('scroll',moveOnScroll,{passive:true})
}
