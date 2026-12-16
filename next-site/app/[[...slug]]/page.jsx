import parse from 'html-react-parser'
import content from '../../content.cjs'
import Atmosphere from '../Atmosphere'
import {notFound} from 'next/navigation'

const {pages,header,footer}=content
export const dynamicParams=false
export function generateStaticParams(){
  return Object.keys(pages).map(key=>({slug:key==='index'?[]:[key]}))
}
async function getPage(params){
  const {slug=[]}=await params
  const key=slug.join('/')||'index'
  if(!Object.hasOwn(pages,key))notFound()
  return pages[key]
}
export async function generateMetadata({params}){
  const {title,desc,photo}=await getPage(params)
  return {title:title+' | Weddings in Minutes',description:desc,openGraph:{images:['/'+(photo||'hero')+'.webp']}}
}
function Section({html}){
  // Only trusted markup from the local content catalogue is parsed.
  return parse(html.replace(/href="index.html/g,'href="/').replace(/href="([\w-]+)\.html/g,'href="/$1'))
}
export default async function WeddingPage({params}){
  const page=await getPage(params)
  return <div className={page.key}>
    <Section html={header}/>
    <main>
      <Section html={page.intro}/>
      <Section html={page.body}/>
      <Section html={page.cta}/>
    </main>
    <Section html={footer}/>
    <Atmosphere home={page.key==='index'}/>
  </div>
}
