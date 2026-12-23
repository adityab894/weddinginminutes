import { imagePath } from '@/config/images'
import type { Metadata } from 'next'
export interface PageInfo {
  title: string
  description: string
  image: string
}
export function pageMetadata({ title, description, image }: PageInfo): Metadata {
  return {
    title: title + ' | Wedding in Minutes',
    description,
    openGraph: { images: [imagePath(image)] },
  }
}
