import {pages,Site} from '../Pages'
import {notFound} from 'next/navigation'

export const dynamicParams=false
export function generateStaticParams(){
  return Object.keys(pages).map(key=>({slug:key==='index'?[]:[key]}))
}
async function getId(params){
  const {slug=[]}=await params
  const key=slug.join('/')||'index'
  if(!Object.hasOwn(pages,key))notFound()
  return key
}
export async function generateMetadata({params}){
  const [title,description,image]=pages[await getId(params)]
  return {
    metadataBase:new URL(process.env.SITE_URL||'https://wedding-in-minutes.soaringimpala32.chatgpt.site'),
    title:title+' | Wedding in Minutes',description,openGraph:{images:['/'+image+'.webp']}
  }
}
export default async function WeddingPage({params}){
  return <Site id={await getId(params)}/>
}
