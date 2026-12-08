import type { Project } from '../types/portfolio'

/**
 * Placeholder project catalog.
 * Replace with your actual project details, screenshots in `public/image/`, and live URLs.
 */
export const PROJECTS: Project[] = [
  {
    id: 'project-1',
    slug: 'neural-canvas-studio',
    title: 'Project Alpha — Placeholder',
    tagline: 'Interactive Full-Stack & AI Workspace',
    shortDescription:
      'Placeholder summary for your first featured project. Click this card to explore the rotating snippet gallery, full technical overview, and live project link.',
    detailedDescription:
      'This dedicated project page holds the expanded breakdown for Project Alpha. Once you share your real project details, this section will present the architecture, key engineering challenges, measurable outcomes, and screenshots across every view of the application.',
    year: '2026',
    role: 'FullStack & AI Engineer',
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AI SDK'],
    liveUrl: 'https://example.com/project-alpha',
    repoUrl: 'https://github.com',
    cardImages: [
      '/image/project-1-a.svg',
      '/image/project-1-b.svg',
      '/image/project-1-c.svg',
    ],
    snippets: [
      {
        id: 'p1-s1',
        src: '/image/project-1-a.svg',
        title: 'Landing & Core Workspace',
        caption: 'Primary interactive view and navigation shell',
      },
      {
        id: 'p1-s2',
        src: '/image/project-1-b.svg',
        title: 'Inference Pipeline Panel',
        caption: 'Real-time streaming output and telemetry metrics',
      },
      {
        id: 'p1-s3',
        src: '/image/project-1-c.svg',
        title: 'Analytics & State Inspector',
        caption: 'Structured insights and execution timeline',
      },
      {
        id: 'p1-s4',
        src: '/image/project-2-a.svg',
        title: 'Command Palette View',
        caption: 'Keyboard-first workflow orchestration',
      },
      {
        id: 'p1-s5',
        src: '/image/project-2-b.svg',
        title: 'Mobile Responsive Layout',
        caption: 'Adaptive grid across compact viewports',
      },
      {
        id: 'p1-s6',
        src: '/image/project-3-a.svg',
        title: 'API & Webhook Logs',
        caption: 'Live event inspection and request traces',
      },
    ],
  },
  {
    id: 'project-2',
    slug: 'distributed-pulse-engine',
    title: 'Project Beta — Placeholder',
    tagline: 'Real-Time Data & Systems Platform',
    shortDescription:
      'Placeholder summary for your second featured project. Alternating layout pairs a 3-snippet preview stack with your project story and technical stack.',
    detailedDescription:
      'This dedicated project page holds the expanded breakdown for Project Beta. Replace this text with your real product goals, system design choices, latency/scale highlights, and live deployment link.',
    year: '2026',
    role: 'Lead FullStack Engineer',
    techStack: ['Next.js', 'Go', 'Redis', 'WebSockets', 'Docker'],
    liveUrl: 'https://example.com/project-beta',
    repoUrl: 'https://github.com',
    cardImages: [
      '/image/project-2-a.svg',
      '/image/project-2-b.svg',
      '/image/project-2-c.svg',
    ],
    snippets: [
      {
        id: 'p2-s1',
        src: '/image/project-2-a.svg',
        title: 'Live Telemetry Grid',
        caption: 'Sub-second stream aggregation dashboard',
      },
      {
        id: 'p2-s2',
        src: '/image/project-2-b.svg',
        title: 'Cluster Topology Map',
        caption: 'Interactive node status and throughput graph',
      },
      {
        id: 'p2-s3',
        src: '/image/project-2-c.svg',
        title: 'Alerting Rule Builder',
        caption: 'Threshold configuration and incident routing',
      },
      {
        id: 'p2-s4',
        src: '/image/project-1-a.svg',
        title: 'Query Console',
        caption: 'Structured filtering and instant replay',
      },
      {
        id: 'p2-s5',
        src: '/image/project-3-b.svg',
        title: 'Deployment Health',
        caption: 'Zero-downtime rollout verification',
      },
      {
        id: 'p2-s6',
        src: '/image/project-3-c.svg',
        title: 'Audit Trail',
        caption: 'Immutable change history and access logs',
      },
    ],
  },
  {
    id: 'project-3',
    slug: 'autonomous-agent-forge',
    title: 'Project Gamma — Placeholder',
    tagline: 'Applied AI & Creative Web Experience',
    shortDescription:
      'Placeholder summary for your third featured project. Click to inspect the circular orbital snippet showcase and visit the live experience.',
    detailedDescription:
      'This dedicated project page holds the expanded breakdown for Project Gamma. Once you provide your third project details and screenshots, this view will showcase every key screen in the 3D rotating showcase above.',
    year: '2025',
    role: 'AI & Frontend Architect',
    techStack: ['React', 'Python', 'FastAPI', 'Vector DB', 'Framer Motion'],
    liveUrl: 'https://example.com/project-gamma',
    repoUrl: 'https://github.com',
    cardImages: [
      '/image/project-3-a.svg',
      '/image/project-3-b.svg',
      '/image/project-3-c.svg',
    ],
    snippets: [
      {
        id: 'p3-s1',
        src: '/image/project-3-a.svg',
        title: 'Agent Studio Canvas',
        caption: 'Visual node graph for multi-step reasoning',
      },
      {
        id: 'p3-s2',
        src: '/image/project-3-b.svg',
        title: 'Evaluation Matrix',
        caption: 'Side-by-side prompt and retrieval benchmarks',
      },
      {
        id: 'p3-s3',
        src: '/image/project-3-c.svg',
        title: 'Knowledge Indexer',
        caption: 'Semantic chunking and embedding explorer',
      },
      {
        id: 'p3-s4',
        src: '/image/project-1-b.svg',
        title: 'Streaming Chat Surface',
        caption: 'Citation-backed conversational interface',
      },
      {
        id: 'p3-s5',
        src: '/image/project-2-c.svg',
        title: 'Cost & Token Guardrails',
        caption: 'Real-time budget limits and latency tracking',
      },
      {
        id: 'p3-s6',
        src: '/image/project-1-c.svg',
        title: 'SDK Integration Docs',
        caption: 'Drop-in client bindings and sandbox',
      },
    ],
  },
]
