import type { Reel, Moment } from '@/types/reels'
export const reels: Reel[] = [
  {
    id: 'sangeet-couple',
    title: 'The entrance',
    alt: 'A couple in silver and black take the stage at their sangeet',
  },
  {
    id: 'sangeet-stage',
    title: 'Sangeet night',
    alt: 'Friends and family perform for the couple under colourful stage lights',
  },
  {
    id: 'sangeet-party',
    title: 'The dance floor',
    alt: 'The bride dances and the crowd joins in at the sangeet',
  },
]
export const moments: Moment[] = [
  [
    'Haldi',
    'turmeric',
    'Traditions',
    'The haldi ceremony',
    'Catch the moment you turn your palms up to show the camera.',
  ],
  [
    'Under the veil',
    'veil',
    'Candids',
    'A quiet glance',
    'A few seconds of stillness before the bridal entry.',
  ],
  [
    'The bangles',
    'bangles',
    'Candids',
    'Finishing touches',
    'Let the sound of the bangles lead into the ceremony.',
  ],
  [
    'Hand in hand',
    'vows',
    'Traditions',
    'The wedding vows',
    'Follow the little gestures between the two of you.',
  ],
  [
    'Sangeet',
    'sangeet',
    'Trends',
    'The surprise performance',
    'Match the rehearsal to the live dance on the same beat. End on the couple’s reaction.',
  ],
  [
    'The wedding crew',
    'friends',
    'Trends',
    'One take with your friends',
    'Pass a pair of sunglasses from the bride’s friends to the groom’s crew. Bring everyone together for the final frame.',
  ],
  [
    'Baraat',
    'baraat',
    'Traditions',
    'The groom’s entrance',
    'Follow the groom from the first dhol beat to the welcome.',
  ],
  [
    'Engagement',
    'engagement',
    'Candids',
    'The ring exchange',
    'Stay close for the ring exchange, then turn towards the people cheering.',
  ],
]
export const clips = new Set(['turmeric', 'bangles', 'veil', 'vows'])
