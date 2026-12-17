import {Social} from './Social'
import {Rings} from './Rings'
import {Header,Logo,Hero,Gallery,Arrow,Traditions,Enquiry} from './Studio'
import {collections,settings,steps,notes,questions} from './collections'
import {cultures,destinations} from './catalogue'

export const pages={
  index:['Destination wedding content creators & social media','On-site wedding reels, Stories and social account management for destination weddings across India. Backed by Reels In Minutes.','lake'],
  services:['What we do','We film the celebrations, edit reels on site and manage your social accounts with your permission.','iphone-wedding'],
  packages:['Wedding packages','Start with one celebration or the whole wedding. We tailor every package to your traditions and how you want to share them.','pinkcity'],
  stories:['Reel ideas','Find a ritual, a candid moment or a trend to add to your wedding brief.','friends'],
  destinations:['Destination weddings','From the courtyards of Jaipur to the backwaters of Kerala, we travel across India to film your celebrations.','lake'],
  india:['Weddings of India','Tell us the customs you grew up with and the ones you’re bringing together.','backwaters'],
  contact:['Tell us your dates','Share your celebrations and the way you’d like to see them on your socials.','lake'],
  about:['About us','Wedding in Minutes is a wedding content and social media team backed by Reels In Minutes.','iphone-wedding'],
  engagements:['Engagement reels','From the last nervous glance to the cheer after the ring exchange, we film the moments you want to keep.','engagement'],
  process:['How it works','Your family sets the traditions. You decide what we capture and share.','bride'],
  luxury:['Private celebrations','You decide what appears online and what stays in the family.','heirloom'],
  partners:['Creative partners','For venues, photographers and wedding professionals who want a dedicated social content team on site.','sangeet'],
  journal:['Field notes','Ideas for making wedding content personal to you and your families.','haldi'],
  terms:['Terms of Service','Wedding coverage, delivery and permission to post.','heirloom'],
  policies:['Privacy Policy','How we handle your enquiry and wedding content.','lake']
}
for(const [name,type,idea] of destinations){
  const file=name.toLowerCase()
  pages[file]=[name+' weddings',idea,settings.find(([place])=>place===name)?.[1]||file]
}
cultures.forEach(([name,region,faith,abbr,rituals,question],i)=>{pages['tradition-'+i]=[name,question,['heirloom','sangeet','pinkcity','friends','backwaters','haldi','bride','engagement'][i]]})
notes.forEach(([name,pic,desc],i)=>{pages['note-'+i]=[name,desc,pic]})

function Button({to,children}){
  return <a className="btn" href={to}>{children}<Arrow/></a>
}
function Packages(){
  return <section className="section packages" id="collections">
    <small className="eyebrow">Custom collections</small>
    <h2>How much of the story <em>should we tell?</em></h2>
    <div className="cards">{collections.map(({name,image,line,copy},i)=><article key={name}>
      <img className={image} loading="lazy" src={'/'+image+'.webp'} alt=""/>
      <small>0{i+1} &nbsp; / &nbsp; {line}</small><h3>{name}</h3><p>{copy}</p>
      <a href={'/contact?package='+encodeURIComponent(name)} className="inline">Customize this package <Arrow/></a>
    </article>)}</div>
    <p className="note">Each collection is a starting point. We agree on coverage hours, reel counts, posting permissions and delivery times before you book.</p>
  </section>
}
function Services(){
  return <section className="section split ink">
    <figure className="editorial"><img loading="lazy" src="/iphone-wedding.webp" width="1122" height="1402" alt="A wedding creator records the bride and groom on an iPhone under a floral mandap"/></figure>
    <div><small className="eyebrow">Our wedding content team</small>
      <h2>In the room <em>and on your feed.</em></h2>
      <h3>Rituals, big and small</h3><p>We follow your family’s customs, from a blessing at home to the haldi, sangeet and baraat. Tell us who to look for and which details carry meaning.</p>
      <h3>Trend-led reels</h3><p>Bring us a saved sound or a running joke. We’ll shoot with the bride, groom and their friends while everyone’s together.</p>
      <h3>Social media management</h3><p>Our team edits on site, writes captions and posts approved reels and Stories from your account. Selected edits can go live in minutes, depending on your package.</p>
      <a className="inline" href="/process">How it works <Arrow/></a>
    </div>
  </section>
}
function Places({full=false}){
  const tiles=full?[...settings,...destinations.filter(([name])=>!settings.some(([city])=>name===city)).map(([name])=>[name,name.toLowerCase()])]:settings
  return <section className="section places">
    <small className="eyebrow">Across India</small>
    <div className="line"><h2>Where are you <em>celebrating?</em></h2>{!full&&<a className="inline" href="/destinations">All destinations <Arrow/></a>}</div>
    <div className="cards">{tiles.map(([place,img])=><a key={place} href={'/'+place.toLowerCase()} className="moment">
      <img loading="lazy" className={img} src={'/'+img+'.webp'} alt=""/><span>{place} <Arrow/></span>
    </a>)}</div>
    <a className="inline" href="/india">Explore traditions across India <Arrow/></a>
  </section>
}
function FAQ(){
  return <section className="section faq"><h2>Before <em>you book</em></h2><div>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
}
function Steps(){
  return <section className="section prose"><small className="eyebrow">From first call to first post</small>
    {steps.map(([name,copy],i)=><article key={name}><small>0{i+1}</small><h3>{name}</h3><p>{copy}</p></article>)}
  </section>
}
function Feature({label,title,copy,href,action}){
  return <section className="section prose"><small className="eyebrow">{label}</small><h2>{title}</h2>{copy.map(t=><p key={t}>{t}</p>)}{href&&<Button to={href}>{action}</Button>}</section>
}
function Content({id}){
  if(id==='index')return <><Hero/><Gallery/><Services/><Packages/><FAQ/></>
  if(id==='stories')return <Gallery full/>
  if(id==='services')return <><Services/><Packages/><FAQ/></>
  if(id==='packages')return <><Packages/><FAQ/></>
  if(id==='process')return <><Steps/><FAQ/></>
  if(id==='contact'||id==='partners')return <Enquiry partner={id==='partners'}/>
  if(id==='destinations')return <Places full/>
  if(id==='india')return <section className="section prose"><h2>Find your traditions</h2><Traditions/></section>
  if(id==='journal')return <section className="section prose">{notes.map(([title],i)=><a key={title} className="row" href={'/note-'+i}>{title}<Arrow/></a>)}</section>
  if(id.startsWith('note-')){
    const [title,file,lead,...text]=notes[Number(id.slice(5))]
    return <Feature title={lead} copy={text} label="Field notes" href="/journal" action="More stories"/>
  }
  if(id==='about')return <><Feature label="Backed by Reels In Minutes" title="You know the people. We learn the details." copy={['Who will start the dancing? Who’s flying in as a surprise? Which family tradition happens before the guests arrive? Those are the questions we ask before a shoot.','We’re a team of content creators and editors working across India. We join you at the celebration, shoot in vertical format and share the edits with you or publish them on your behalf.','Your wedding stays yours. You decide what we film, who approves the content and what goes online.']} href="/process" action="See how it works"/><Gallery/></>
  if(id==='engagements')return <><Feature label="The first celebration" title="Start with the ring exchange." copy={['We’ll film the hands, the faces and the moment the families come together. If you want a trend with your friends, send us the reference and tell us who’s in.','Choose a private first edit or let us share the announcement from your account once you approve it.']} href="/contact?for=Engagement" action="Enquire about an engagement"/><Gallery full/></>
  if(id==='luxury')return <Feature label="Private coverage" title="Some moments belong to your family." copy={['Let us know which guests prefer to stay off camera. Choose a private handover, or name the person who can approve content for posting.','Permission to post from your account is separate from permission to feature your content in our portfolio. We ask before sharing any client work.']} href="/packages" action="See packages"/>
  if(id==='terms')return <Feature label="Wedding in Minutes" title="Booking and coverage" copy={[
    'An enquiry starts a conversation. It does not reserve a date. Before you book, we confirm availability and agree with you on the events, travel, fees and deliverables.',
    'Your package sets the number of reels and Stories, the editing schedule and the delivery times. Tell us which moments to prioritise and which to keep private.',
    'We only post to your accounts with your permission. You choose who approves the edits and when we can publish. We ask separately before featuring your wedding in our portfolio.',
    'The reels and images on this site include Pexels footage and AI-generated illustrations. They show ideas for your coverage. Your booking determines what we create for you.'
  ]} href="/contact" action="Contact us"/>
  if(id==='policies')return <Feature label="Privacy Policy" title="Your information" copy={['When you submit an enquiry, Wedding in Minutes stores your contact details and the information you share in a private database hosted through Sites and Cloudflare. We also send the enquiry via ShipMyForm, which stores the submission and forwards it to our team by email. We use these details to respond and plan your coverage. To request a correction or deletion, use the enquiry form and mention your request in the message.','Please leave passwords out of your enquiry. If you contact us through Instagram or WhatsApp, those services also process your messages under their own privacy policies.','The homepage opens with excerpts from a Wedding in Minutes sangeet reel. The gallery includes Pexels footage and generated illustrations for reel ideas. Posting from a couple’s account requires their permission. We seek separate approval before showing client content here.']} href="/contact" action="Contact us"/>
  if(id.startsWith('tradition-')){
    const [name,,,,rituals]=cultures[Number(id.slice(10))]
    return <Feature label="Traditions to discuss" title={rituals.split('|').join(' · ')} copy={['Every family celebrates differently. Walk us through the order of your ceremonies, including smaller rituals at home, and tell us what to keep off camera.','We’ll tailor the shoot, the tone of each reel and the posting schedule to both families.']} href={'/contact?for='+encodeURIComponent(name)} action="Share your traditions"/>
  }
  const [place]=destinations.find(([name])=>id===name.toLowerCase())
  const local={
    Jaipur:'A courtyard sangeet, a baraat under the palace arches and a transition reel with the wedding party. We can film each across the weekend and post the edits in the order you choose.',
    Kerala:'Tell us about the rituals your families follow. We can capture the morning preparations, a quiet blessing and the ceremony, with natural sound from the backwaters.',
    Udaipur:'We can follow the lake crossing with a private first look, then capture the reactions on the terrace. Tell us which of these you’d like your friends to see first.'
  }
  return <><Feature label="Destination coverage" title={'Your celebrations in '+place} copy={[local[place]||'From the first arrivals to the final dance, choose the functions and moments you want us to film.', 'Share your dates, venues and family customs. We’ll confirm travel, crew availability and the posting arrangements for your account.']} href={'/contact?for='+place} action="Enquire for this destination"/><Packages/></>
}
export function Site({id}){
 const [title,intro,pic]=pages[id]
 return <>
   <Header active={id}/>
   <main id="top">
     {id!=='index'&&<section className="inner"><img alt="" className={'cover '+pic} src={'/'+pic+'.webp'} fetchPriority="high"/><div><small className="eyebrow">Wedding in Minutes</small><h1>{title}</h1><p>{intro}</p></div></section>}
     <Content id={id}/>
     {!['contact','partners','policies','terms'].includes(id)&&<section className="section end"><Rings/><div><small>Wedding in Minutes</small><h2>Tell us about <em>your wedding.</em></h2><Button to="/contact">Start your brief</Button></div></section>}
   </main>
   <footer>
    <div className="signature"><Logo/><p>Wedding films for your feed.<br/>Backed by Reels In Minutes.</p><Social/></div>
    <div><small>Discover</small><a href="/services">Our services</a><a href="/stories">Reel ideas</a><a href="/packages">Packages</a><a href="/process">How it works</a></div>
    <div><small>Coverage</small><a href="/destinations">Destinations</a><a href="/india">Weddings of India</a><a href="/engagements">Engagements</a><a href="/luxury">Private coverage</a></div>
    <div><small>Studio</small><a href="/about">About us</a><a href="/journal">Field notes</a><a href="/partners">Work with us</a><a href="/contact">Enquire now ↗</a></div>
    <div className="footnote">
      <span>© 2026 Wedding In Minutes. All rights reserved.</span>
      <div className="legalLinks"><a href="/policies">Privacy Policy</a><a href="/terms">Terms of Service</a></div>
      <a className="backTop" href="#top" aria-label="Back to top">
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M18 18 6 6m0 11V6h11"/></svg>
      </a>
    </div>
   </footer>
 </>
}
