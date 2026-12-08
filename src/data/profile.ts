import type { NavItem, ProfileData } from '../types/portfolio'

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Intro' },
  { id: 'about', label: 'Identity' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const PROFILE_DATA: ProfileData = {
  brand: 'DIPESH',
  hero: {
    eyebrow: 'PORTFOLIO // EDITION 2026',
    headline: 'I build quiet systems that think clearly in the dark.',
    quote:
      '“Craft lives in the unseen details—where disciplined engineering meets deliberate human experience.”',
    intentionLines: [
      'Designing resilient full-stack architectures and intelligent interfaces that feel effortless on the surface.',
      'Every interaction is intentional: minimal noise, sharp clarity, and software engineered to endure.',
    ],
  },
  about: {
    prefix: 'Currently engineering as a',
    roles: ['FullStack Developer', 'AI Engineer'],
    descriptions: [
      'Architecting end-to-end web platforms, real-time interfaces, and scalable backend systems from first principles.',
      'Integrating applied machine learning, LLM workflows, and interactive visual engineering into production products.',
    ],
    achievements: [
      {
        id: 'ach-1',
        indexLabel: '01',
        title: "SIH'25 HACKATHON WINNER",
        description:
          'Built an autonomous multi-agent workflow prototype in 36 hours, placing 1st across 120+ competing teams.',
        tags: ['AGENTS', 'LLM PIPELINES', 'REACT'],
        images: [
          '/image/ach-1-1.svg',
          '/image/ach-1-2.svg',
          '/image/ach-1-3.svg',
          '/image/ach-1-4.svg',
        ],
        accentColor: '#e4e4e7',
      },
      {
        id: 'ach-2',
        indexLabel: '02',
        title: 'OPEN SOURCE CONTRIBUTOR',
        description:
          'Authored and maintained developer tooling & UI motion primitives adopted across production TypeScript apps.',
        tags: ['TYPESCRIPT', 'OSS', 'TOOLING'],
        images: [
          '/image/ach-2-1.svg',
          '/image/ach-2-2.svg',
          '/image/ach-2-3.svg',
          '/image/ach-2-4.svg',
        ],
        accentColor: '#3b82f6',
      },
      {
        id: 'ach-3',
        indexLabel: '03',
        title: 'FULLSTACK DEVELOPER',
        description:
          'Engineered low-latency distributed APIs and real-time dashboards handling thousands of concurrent streams.',
        tags: ['NODE.JS', 'POSTGRES', 'WEBSOCKETS'],
        images: [
          '/image/ach-3-1.svg',
          '/image/ach-3-2.svg',
          '/image/ach-3-3.svg',
          '/image/ach-3-4.svg',
        ],
        accentColor: '#a855f7',
      },
    ],
  },
  contact: {
    heading: "Let's build something remarkable.",
    subheading:
      'Open to full-stack engineering roles, AI product collaborations, and ambitious technical builds.',
    links: [
      {
        id: 'email',
        label: 'Email',
        value: 'dipesh@example.com',
        href: 'mailto:dipesh@example.com',
      },
      {
        id: 'phone',
        label: 'Phone',
        value: '+91 00000 00000',
        href: 'tel:+910000000000',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/dipesh',
        href: 'https://linkedin.com',
        external: true,
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/dipesh',
        href: 'https://github.com',
        external: true,
      },
      {
        id: 'leetcode',
        label: 'LeetCode',
        value: 'leetcode.com/dipesh',
        href: 'https://leetcode.com',
        external: true,
      },
      {
        id: 'instagram',
        label: 'Instagram',
        value: '@dipesh',
        href: 'https://instagram.com',
        external: true,
      },
      {
        id: 'buymecoffee',
        label: 'Buy Me a Coffee',
        value: 'buymeacoffee.com/dipesh',
        href: 'https://buymeacoffee.com',
        external: true,
      },
    ],
  },
}
