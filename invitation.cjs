// Layered metalwork for the invitation, drawn around a shared pivot.
const radial=(count,shape)=>Array.from({length:count},(_,i)=>`<g transform="rotate(${360*i/count})">${shape}</g>`).join('')
const halo=`<svg viewBox="-510 -510 1020 1020" class="halo" fill="none" stroke="currentColor" aria-hidden="true">
${[401,406,419,461,466,489].map(r=>`<circle r="${r}"/>`).join('')}
${radial(96,'<circle cy="-412" r="3"/><path d="M0 -465Q-17 -444 0 -419Q17 -444 0 -465ZM0 -451v19"/>')}
${radial(48,'<path d="M-32 -488Q-8 -480 0 -505Q8 -480 32 -488M-30 -467Q0 -506 30 -467"/><circle cy="-476" r="3" fill="currentColor"/>')}
</svg>`
const petals=[[2,28,23,-43,70],[44,25,26,30,48],[48,75,33,115,100],[29,87,15,43,55],[93,22,30,20,130],[97,62,24,150,70],[58,88,20,178,38],[6,80,28,122,112],[87,76,40,42,70],[37,17,12,134,26],[52,36,13,-30,18],[89,36,12,9,60]]
const floating=petals.map(([x,y,w,a,z],i)=>`<i class="petal" style="left:${x}%;top:${y}%;--size:${w};--a:${a}deg;--depth:${z}px;--delay:-${i*.74}s"></i>`).join('')
const stage=`<div class="stage"><div class="tabletop"></div><button type="button" class="invitation" aria-label="Open wedding invitation" aria-expanded="false">
${halo}<span class="window"><img id="scene" src="hero.webp" fetchpriority="high" alt="A bride and groom surrounded by rose petals"></span>
<img class="arch" src="arch.webp" alt="" fetchpriority="high">
<span class="seal"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 10V3h7M14 21h7v-7M3 3l7 7m4 4 7 7"/></svg></span></button></div><div class="air" aria-hidden="true">${floating}</div>`
module.exports=stage

