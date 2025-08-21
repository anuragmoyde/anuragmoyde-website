export const SITE = {
  name: 'Anurag Moyde',
  title: 'Anurag Moyde — Product, AI & Social Impact',
  description:
    'Personal website of Anurag Moyde, CS & Entrepreneurship @ Ashoka University — product, AI/ML, consulting, and social impact projects.',
  url: 'https://anuragmoyde.com',
  ogImage: '/og',
  email: 'anurag.moyde_ug25@ashoka.edu.in',
  phone: '+919770711005',
  location: 'India',
  socials: {
    linkedin: 'https://linkedin.com/in/anuragmoyde',
    github: 'https://github.com/anuragmoyde',
    x: 'https://x.com/anuragmoyde',
  },
} as const

export type SiteConfig = typeof SITE