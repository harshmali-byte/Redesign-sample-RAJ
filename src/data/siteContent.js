import corrugatedBoxImg from '../assets/Corrugated-Box.webp'
import printedCartonsImg from '../assets/Printed-Cartons.webp'
import corrugatedRollImg from '../assets/Corrugated-Roll.webp'
import corrugatedSheetsImg from '../assets/corrugated-sheets.jpg'
import dieCutBoxesImg from '../assets/Die-Cut-Boxes.webp'
import heavyDutyBoxesImg from '../assets/heavy-duty-corrugated-pallet-boxes.webp'
import eFluteCartonsImg from '../assets/E-Flute-Boxes.webp'
import hdpeLaminatedBoxesImg from '../assets/hdpe-laminated-box.webp'

export const company = {
  name: 'Raj Packers',
  tagline: 'Premium corrugated packaging for India\'s industries.',
  website: 'https://rajpackers.net/',
  founded: '1994',
  experience: '30+',
  support: '24/7',
  phone: '07874724171',
  phoneDisplay: '078747 24171',
  email: 'rajpackers_por@yahoo.com',
  address: 'C-1/245, Ramangamdi Industrial Estate, GIDC, Vadodara, Gujarat 390009',
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

export const products = [
  {
    slug: 'corrugated-box',
    name: 'Corrugated Box',
    shortDescription: 'Suitable for transit protection, stacking safety, and product-specific custom sizing.',
    keywords: ['corrugated box', 'shipping box', 'master carton'],
    image: corrugatedBoxImg,
  },
  {
    slug: 'printed-cartons',
    name: 'Printed Cartons',
    shortDescription:
      'Go-to printed paperboard solution when the product is light in weight and doesn’t require heavy corrugation.',
    keywords: ['printed cartons', 'printed box', 'pharma', 'fmcg'],
    image: printedCartonsImg,
  },
  {
    slug: 'corrugated-roll',
    name: 'Corrugated Roll',
    shortDescription: 'Flexible rolls for surface protection, wrapping and cushioning during transport.',
    keywords: ['corrugated roll', 'roll'],
    image: corrugatedRollImg,
  },
  {
    slug: 'corrugated-sheets',
    name: 'Corrugated Sheets',
    shortDescription: 'Flat sheets for interleaving, layering and custom in-plant fabrication.',
    keywords: ['corrugated sheets', 'sheets'],
    image: corrugatedSheetsImg,
  },
  {
    slug: 'die-cut-boxes',
    name: 'Die-Cut Boxes',
    shortDescription: 'Profiled boxes designed for specific product shapes and branding layouts.',
    keywords: ['die-cut boxes', 'die cut'],
    image: dieCutBoxesImg,
  },
  {
    slug: 'heavy-duty-boxes',
    name: 'Heavy Duty Boxes',
    shortDescription: 'High-strength multi-ply constructions for heavy or high-value industrial products.',
    keywords: ['heavy duty box', 'export packaging'],
    image: heavyDutyBoxesImg,
  },
  {
    slug: 'e-flute-cartons',
    name: 'E-Flute Cartons',
    shortDescription: 'Compact, premium-looking cartons that balance appearance with structural performance.',
    keywords: ['e-flute', 'e flute'],
    image: eFluteCartonsImg,
  },
  {
    slug: 'hdpe-laminated-boxes',
    name: 'HDPE Laminated Boxes',
    shortDescription: 'Laminated corrugated boxes for superior moisture resistance and rough handling.',
    keywords: ['hdpe laminated boxes', 'laminated'],
    image: hdpeLaminatedBoxesImg,
  },
]

export const industries = ['Pharmaceutical', 'FMCG', 'Automobile', 'Engineering']

function getYearsExperience() {
  const foundedYear = Number(company.founded)
  const currentYear = new Date().getFullYear()
  if (!Number.isFinite(foundedYear)) return company.experience
  const years = Math.max(currentYear - foundedYear, 1)
  return `${years}+`
}

export function getHomeStats() {
  return [
    [company.founded, 'Established'],
    [getYearsExperience(), 'Years of Trust'],
    [`${products.length}+`, 'Core Product Types'],
    ['POR GIDC', 'Plant Location'],
  ]
}

export function getAboutStats() {
  return [
    [company.founded, 'Established'],
    [getYearsExperience(), 'Years Experience'],
    ['14km', 'From Vadodara'],
    ['B2B', 'Industry Focus'],
  ]
}

export const blogPosts = [
  {
    slug: 'top-corrugated-box-manufacturers-vadodara',
    title: 'Top 10 Corrugated Box Manufacturers in Vadodara',
    excerpt: 'A practical comparison checklist for quality, capacity, and delivery reliability before selecting a supplier.',
    category: 'Industry',
    date: 'May 2026',
  },
  {
    slug: 'best-corrugated-box-manufacturers-india',
    title: 'Best 10 Corrugated Box Manufacturers in India',
    excerpt: 'Understand what makes corrugated manufacturers dependable for high-volume B2B packaging requirements.',
    category: 'Packaging',
    date: 'May 2026',
  },
  {
    slug: 'corrugated-box-manufacturers-ahmedabad',
    title: 'Top Corrugated Box Manufacturers in Ahmedabad',
    excerpt: 'How regional sourcing can improve lead times and consistency for industrial dispatch operations.',
    category: 'Regional',
    date: 'Apr 2026',
  },
  {
    slug: 'why-corrugated-packaging-for-b2b',
    title: 'Why Corrugated Packaging Works for B2B Supply Chains',
    excerpt: 'Corrugated formats balance cost, strength, and custom flexibility for large-scale industrial movement.',
    category: 'Insight',
    date: 'Apr 2026',
  },
  {
    slug: 'how-to-choose-heavy-duty-boxes',
    title: 'How to Choose Heavy Duty Corrugated Boxes',
    excerpt: 'A quick guide to load capacity, flute options, and durability metrics for heavy products.',
    category: 'Guide',
    date: 'Apr 2026',
  },
  {
    slug: 'printed-cartons-for-brand-visibility',
    title: 'Printed Cartons for Better Brand Visibility',
    excerpt: 'Branded secondary packaging can improve shelf impact while preserving structural protection.',
    category: 'Printed Packaging',
    date: 'Mar 2026',
  },
  {
    slug: 'benefits-of-hdpe-laminated-boxes',
    title: 'Benefits of HDPE Laminated Corrugated Boxes',
    excerpt: 'Why laminated corrugated formats are preferred for moisture-sensitive and rough handling conditions.',
    category: 'Material',
    date: 'Mar 2026',
  },
  {
    slug: 'corrugated-roll-vs-sheets',
    title: 'Corrugated Roll vs Corrugated Sheets: What to Use',
    excerpt: 'Selection criteria based on wrapping method, product size, and transport handling.',
    category: 'Comparison',
    date: 'Mar 2026',
  },
  {
    slug: 'e-flute-cartons-use-cases',
    title: 'Common Use-Cases of E-Flute Cartons',
    excerpt: 'Ideal where premium finish and compact structure are both required in one packaging format.',
    category: 'Product',
    date: 'Feb 2026',
  },
  {
    slug: 'reducing-packaging-damage',
    title: 'Ways to Reduce Packaging Damage in Transit',
    excerpt: 'A preventive approach to minimize return risk by matching box construction to shipping realities.',
    category: 'Logistics',
    date: 'Feb 2026',
  },
  {
    slug: 'packaging-for-pharma-industry',
    title: 'Packaging Needs of Pharmaceutical Companies',
    excerpt: 'Consistency, cleanliness, and protective design are key factors for pharma packaging operations.',
    category: 'Industry',
    date: 'Jan 2026',
  },
  {
    slug: 'fmcg-packaging-volume-strategy',
    title: 'FMCG Packaging Strategy for High Volumes',
    excerpt: 'Balancing quantity, stackability, and speed of movement in fast-moving goods supply chains.',
    category: 'Industry',
    date: 'Jan 2026',
  },
  {
    slug: 'custom-box-sizing-for-cost-control',
    title: 'Custom Box Sizing for Better Cost Control',
    excerpt: 'Right-fit dimensions can reduce material waste and improve truck space utilization.',
    category: 'Cost Optimization',
    date: 'Jan 2026',
  },
  {
    slug: 'future-of-industrial-corrugated-packaging',
    title: 'Future of Industrial Corrugated Packaging',
    excerpt: 'How quality standards and packaging innovation are shaping modern B2B requirements.',
    category: 'Trends',
    date: 'Dec 2025',
  },
]

const articleTemplate = [
  {
    heading: 'Overview',
    paragraphs: [
      'Choosing the right corrugated packaging partner is important for product safety, shipping efficiency, and long-term cost control.',
      'For B2B industries, the best supplier is one that provides consistent quality, scalable production, and dependable delivery support.',
    ],
  },
  {
    heading: 'What to Evaluate Before Finalizing a Supplier',
    bullets: [
      'Raw material quality and box strength consistency',
      'Custom size and printing capabilities',
      'Production capacity for bulk orders',
      'Lead time reliability and dispatch support',
      'Responsiveness for urgent requirements',
    ],
  },
  {
    heading: 'Why Raj Packers is Preferred',
    paragraphs: [
      'Established in 1994, Raj Packers serves industrial clients with practical and quality-focused corrugated packaging.',
      'With experience across Pharma, FMCG, Automobile, and Engineering sectors, the team offers custom solutions based on actual use-case requirements.',
    ],
  },
  {
    heading: 'Final Takeaway',
    paragraphs: [
      'A strong packaging supplier should improve protection, reduce transit risk, and support your operations with dependable service.',
      'Evaluate capability, consistency, and communication together before making a final decision.',
    ],
  },
]

const articleImageTones = ['sand', 'blue', 'cream']

function withArticleMeta(post, index) {
  return {
    ...post,
    heroImageTone: articleImageTones[index % articleImageTones.length],
    content: articleTemplate,
  }
}

const enrichedBlogPosts = blogPosts.map(withArticleMeta)

export function getBlogPostBySlug(slug) {
  return enrichedBlogPosts.find((post) => post.slug === slug)
}

export function getRelatedBlogPosts(slug, count = 3) {
  return enrichedBlogPosts.filter((post) => post.slug !== slug).slice(0, count)
}

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug)
}

export function getAllProducts() {
  return products
}
