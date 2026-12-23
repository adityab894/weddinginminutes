const images: Record<string, string> = {
  alibaug: '/images/destinations/alibaug.webp',
  backwaters: '/images/destinations/backwaters.webp',
  bangles: '/images/gallery/bangles.webp',
  baraat: '/images/gallery/baraat.webp',
  bride: '/images/weddings/bride.webp',
  engagement: '/images/gallery/engagement.webp',
  friends: '/images/gallery/friends.webp',
  goa: '/images/destinations/goa.webp',
  haldi: '/images/weddings/haldi.webp',
  heirloom: '/images/weddings/heirloom.webp',
  'iphone-wedding': '/images/services/iphone-wedding.webp',
  lake: '/images/destinations/lake.webp',
  lonavala: '/images/destinations/lonavala.webp',
  mahabaleshwar: '/images/destinations/mahabaleshwar.webp',
  pinkcity: '/images/destinations/pinkcity.webp',
  rishikesh: '/images/destinations/rishikesh.webp',
  'sangeet-couple': '/images/hero/sangeet-couple.webp',
  'sangeet-party': '/images/hero/sangeet-party.webp',
  'sangeet-stage': '/images/hero/sangeet-stage.webp',
  sangeet: '/images/gallery/sangeet.webp',
  turmeric: '/images/gallery/turmeric.webp',
  veil: '/images/gallery/veil.webp',
  vows: '/images/gallery/vows.webp',
}
export function imagePath(name: string) {
  return images[name]
}
