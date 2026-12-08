export type SectionId = 'hero' | 'about' | 'projects' | 'contact'

export interface NavItem {
  id: SectionId
  label: string
}

export interface SocialLink {
  id: 'email' | 'phone' | 'linkedin' | 'instagram' | 'github' | 'leetcode' | 'buymecoffee'
  label: string
  value: string
  href: string
  external?: boolean
}

export interface Achievement {
  id: string
  indexLabel: string
  title: string
  description: string
  tags: string[]
  images: string[]
  accentColor: string
}

export interface ProfileData {
  brand: string
  hero: {
    eyebrow: string
    headline: string
    quote: string
    intentionLines: string[]
  }
  about: {
    prefix: string
    roles: string[]
    descriptions: [string, string]
    achievements: Achievement[]
  }
  contact: {
    heading: string
    subheading: string
    links: SocialLink[]
  }
}

export interface ProjectSnippet {
  id: string
  src: string
  title: string
  caption: string
}

export interface Project {
  id: string
  slug: string
  title: string
  tagline: string
  shortDescription: string
  detailedDescription: string
  year: string
  role: string
  techStack: string[]
  liveUrl: string
  repoUrl?: string
  /** Exactly 3 preview images shown in the Section 3 collage */
  cardImages: [string, string, string]
  /** Multiple website snippets displayed in the 3D circular detail carousel */
  snippets: ProjectSnippet[]
}
