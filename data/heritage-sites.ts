/**
 * Heritage site content (single source of truth).
 * Content is decoupled from components: editors update this file and every
 * page that uses <OrganismHeritageGrid /> or <MoleculeHeritageCard /> updates.
 * Visiting hours and ratings are sample content for this prototype.
 */
export type CategoryIcon = 'waves' | 'lighthouse' | 'sun' | 'mountain' | 'map-pin' | 'star'

export interface HeritageSite {
  id: string
  name: string
  location: string
  description: string
  image: string
  category: string
  categoryIcon: CategoryIcon
  badgeColor: string
  visitHours: string
  rating: string
  link: string
  tags: string[]
}

export const heritageSites: HeritageSite[] = [
  {
    id: 'hundred-islands',
    name: 'Hundred Islands National Park',
    location: 'Alaminos, Pangasinan',
    description:
      'A protected area of 124 islands at low tide in the Lingayen Gulf, known for island-hopping, snorkelling and limestone formations.',
    image: '/images/sites/hundred-islands.svg',
    category: 'Island',
    categoryIcon: 'waves',
    badgeColor: '#0d6e5e',
    visitHours: '7 AM – 5 PM',
    rating: '4.9 ★',
    link: '#heritage-grid',
    tags: ['islands', 'snorkelling', 'nature', 'marine'],
  },
  {
    id: 'bolinao-lighthouse',
    name: 'Cape Bolinao Lighthouse',
    location: 'Bolinao, Pangasinan',
    description:
      'A lighthouse first lit in 1905 on Punta Piedra Point, with views of the West Philippine Sea and the Bolinao coastline.',
    image: '/images/sites/bolinao-lighthouse.svg',
    category: 'Lighthouse',
    categoryIcon: 'lighthouse',
    badgeColor: '#6a4c93',
    visitHours: '8 AM – 5 PM',
    rating: '4.7 ★',
    link: '#heritage-grid',
    tags: ['lighthouse', 'historical', 'heritage', 'coastal'],
  },
  {
    id: 'balungao-hot-spring',
    name: 'Balungao Hot Spring Resort',
    location: 'Balungao, Pangasinan',
    description:
      'Natural hot spring pools in eastern Pangasinan, popular for family swimming and relaxing in warm mineral water.',
    image: '/images/sites/balungao-hot-spring.svg',
    category: 'Spring',
    categoryIcon: 'sun',
    badgeColor: '#a8501c',
    visitHours: '6 AM – 6 PM',
    rating: '4.6 ★',
    link: '#heritage-grid',
    tags: ['hot spring', 'wellness', 'nature', 'resort'],
  },
  {
    id: 'lingayen-beach',
    name: 'Lingayen Gulf Beach',
    location: 'Lingayen, Pangasinan',
    description:
      'The shoreline where Allied forces landed in January 1945. Today a grey-sand beach with WWII memorials beside the Provincial Capitol.',
    image: '/images/sites/lingayen-beach.svg',
    category: 'Beach',
    categoryIcon: 'waves',
    badgeColor: '#1565c0',
    visitHours: 'Open 24 hours',
    rating: '4.5 ★',
    link: '#heritage-grid',
    tags: ['beach', 'history', 'wwii', 'coastal'],
  },
  {
    id: 'dagupan-bangus',
    name: 'Dagupan Bangus Festival',
    location: 'Dagupan City, Pangasinan',
    description:
      "An annual celebration of the bangus (milkfish), Dagupan's best-known product, with street dancing, cooking contests and a long grill-out.",
    image: '/images/sites/dagupan-bangus.svg',
    category: 'Festival',
    categoryIcon: 'star',
    badgeColor: '#b71c1c',
    visitHours: 'Annual, April–May',
    rating: '4.8 ★',
    link: '#heritage-grid',
    tags: ['festival', 'culture', 'food', 'celebration'],
  },
  {
    id: 'manaoag-shrine',
    name: 'Our Lady of Manaoag Shrine',
    location: 'Manaoag, Pangasinan',
    description:
      'A Marian basilica visited by pilgrims from across Luzon, home to a centuries-old image of Our Lady of the Rosary.',
    image: '/images/sites/manaoag-shrine.svg',
    category: 'Shrine',
    categoryIcon: 'mountain',
    badgeColor: '#5d4037',
    visitHours: '5 AM – 9 PM',
    rating: '4.9 ★',
    link: '#heritage-grid',
    tags: ['shrine', 'pilgrimage', 'church', 'faith', 'heritage'],
  },
]