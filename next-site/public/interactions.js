const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const head=$('header'),menu=$('#menu'),params=new URLSearchParams(location.search),context=params.get('for')||''
function sticky(){head.classList.toggle('solid',scrollY>32)}
sticky()
addEventListener('scroll',sticky,{passive:true})
menu.onclick=()=>{const open=head.classList.toggle('open');menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
function closeNav(){if(head.classList.contains('open'))menu.click();$('details').open=false}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()})
document.addEventListener('click',e=>{if(!head.contains(e.target))closeNav()})
all('.close').forEach(b=>b.onclick=()=>b.parentElement.close())
const whatsapp=document.body.dataset.phone||'' // Set the verified business number with country code, digits only.
$('.wa').onclick=()=>{
if(!whatsapp)return $('#chat').showModal()
const month=$('[name=month]')?.value
window.open('https://wa.me/'+whatsapp+'?text='+encodeURIComponent("Hi, please share your reel packages for our "+($('[name=event]')?.value||"wedding or engagement")+""+(month?' in '+month:'')+(context?' ('+context+')':'')+" including deliverables and delivery times."),'_blank','noopener')}
const slides=[['hero','A bride and groom surrounded by rose petals','Pheras','9:42','9:55'],['bride','A bride adjusting her earrings','Bridal prep','6:15','6:26'],['fire','A couple seated by the ceremonial fire','Blessings','10:05','10:19']]
let current=0
function slide(dir){
current=(current+dir+3)%3
const [photo,alt,event,start,end]=slides[current]
$('#scene').src=photo+'.webp'
$('#scene').alt=alt
$('#count').textContent='0'+(current+1)
$('.track').style.setProperty('--progress',(current+1)*100/3+'%')
$('.stamp span').textContent=event+' · '+start+' PM'
$('.stamp strong').textContent='Live  '+end+' PM'
if(!reduced)$('#scene').animate([{opacity:.5},{opacity:1}],{duration:500})
}
all('.controls button').forEach((b,i)=>b.onclick=()=>slide(i?1:-1))
if($('#scene')){
let x
$('.hero').ontouchstart=e=>x=e.touches[0].clientX
$('.hero').ontouchend=e=>{const dx=x-e.changedTouches[0].clientX;if(!document.querySelector(".immersive")&&Math.abs(dx)>80)slide(Math.sign(dx))}
}
if($('#film')){
let timer,index
const film=$('#film'),pause=$('#pause')
function frame(){
const [photo,alt]=[['engagement','Engagement ring exchange'],slides[1],slides[2],slides[0]][index++%4]
$('#film img').src=photo+'.webp'
$('#film img').alt=alt
if(!reduced)$('#film img').animate([{opacity:.25},{opacity:1}],{duration:450})}
function toggle(){if(timer){clearInterval(timer);timer=null;pause.textContent='Play'}else{timer=setInterval(frame,3300);pause.textContent='Pause'}}
pause.onclick=reduced?frame:toggle
all('.play').forEach(b=>b.onclick=()=>{index=Number(b.dataset.start||0);frame();film.showModal();if(!reduced)toggle();else pause.textContent='Next'})
film.onclose=()=>{if(timer)toggle()}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer)toggle()})
}
all('.tabs button').forEach(b=>b.onclick=()=>{
all('.tabs button').forEach(o=>{o.classList.toggle('selected',o===b);o.setAttribute('aria-pressed',o===b)})
all('.card').forEach(c=>c.hidden=b.textContent!=='All'&&c.dataset.type!==b.textContent)})
$('.tabs button')?.click()
if($('.hub')){
const choices=all('[data-region]'),[region,faith]=all('#filters select')
$('#filters').onchange=()=>{
choices.forEach(a=>a.hidden=!!((region.value&&a.dataset.region!==region.value&&a.dataset.region!=='Across India')||(faith.value&&a.dataset.faith!==faith.value)))
$('.cultures a:last-child').hidden=choices.some(a=>!a.hidden)}
all('.map path').forEach(path=>{
const choice=choices.find(a=>a.dataset.states.split(' ').includes(path.id)),state=path.getAttribute('aria-label')
if(choice)path.classList.add('active')
path.setAttribute('role','link');path.setAttribute('tabindex','0')
const show=()=>$('output').textContent=state+' · '+(choice?.textContent||'Enquire about a shoot ↗')
path.onmouseenter=path.onfocus=show
path.onclick=()=>location.href=choice?.href||'/contact?for='+encodeURIComponent(state)
path.onkeydown=e=>{if(e.key==='Enter')path.onclick()}
})
}
const form=$('form')
if(form){
const first=$('#first'),second=$('#second'),status=$('[role=status]'),phone=form.elements.phone
const id=crypto.randomUUID()
form.elements.interest.value=context
if(context==='Engagement'&&form.elements.event)form.elements.event.value='Engagement'
if(context==='Multiple functions')form.elements.functions.value='Multiple functions'
$('#context').textContent=context?'Enquiring about '+context:''
form.elements.source.value=(document.referrer||location.pathname)+' '+location.search
if(all('[data-type]').length===0&&['Udaipur','Jaipur','Goa','Kerala','Lonavala','Alibaug','Mahabaleshwar','Rishikesh'].includes(context))form.elements.city.value=context
all('[name=Traditions]').forEach(c=>c.checked=c.value===context)
phone.oninput=()=>phone.setCustomValidity(/^\+?\d{8,15}$/.test(phone.value.replace(/[ ()-]/g,''))?'':'Enter 8 to 15 digits, including your country code.')
function finish(){form.hidden=true;status.textContent='Your enquiry is saved locally in this preview. No message was sent.'}
$('#skip').onclick=finish
form.onsubmit=async e=>{
e.preventDefault()
phone.oninput()
if(!phone.reportValidity())return
const data=JSON.stringify({id,fields:[...new FormData(form)]})
e.submitter.disabled=true
try{
if(location.protocol==='file:')localStorage.setItem(id,data)
else{
const result=await fetch('/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:data})
if(!result.ok)throw Error()}
if(!second.disabled||form.elements.business)return finish()
first.hidden=true;second.disabled=false;second.hidden=false;status.textContent='Contact details saved locally.'
second.querySelector('input').focus()
}catch{status.textContent='Could not save. Check that the local site server is running and try again.'}
finally{e.submitter.disabled=false}
}}
if(!reduced){
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');obs.unobserve(e.target)}}))
all('.blocks article,.split>div').forEach((a,i)=>{a.style.animationDelay=i%3*90+'ms';obs.observe(a)})}

if($('.stamp')&&!reduced){
let minute=42
const display=$('.stamp strong')
const update=()=>{display.textContent=(minute===55?'Live  ':'Editing  ')+'9:'+minute+' PM'}
update()
const ticking=setInterval(()=>{
if(current!==0||minute===55){clearInterval(ticking);return}
minute++
update()
},200)
}

if(document.querySelector('.invitation')){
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
invite.innerHTML='<img alt=""><div class="caption"><div><h2></h2><span></span></div><a class="btn" href="/contact">Get a content quote →</a></div><div class="door"></div><div class="door right"></div><button class="close" aria-label="Close invitation">×</button>'
document.body.append(invite)
arch.onclick=()=>{
  const [photo,alt,event,start,end]=slides[current]
  $('#invite img').src=photo+'.webp'
  $('#invite img').alt=alt
  $('#invite h2').textContent=event
  $('#invite .caption span').textContent=start+' PM  ·  Sample delivery at '+end+' PM'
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

}

// Keep the foreground animation clear of the navigation and calls to action.
const petalMask=document.createElement('style')
petalMask.textContent=`
.hero canvas,.intro canvas{mask-image:linear-gradient(transparent 10%,black 20%,black 78%,transparent 90%)}
@media(max-width:760px){
  .hero canvas{opacity:.78;mask-image:linear-gradient(transparent 11%,black 18%,black 40%,transparent 54%)}
  .intro canvas{opacity:.55}
}`
document.head.append(petalMask)


