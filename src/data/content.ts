import type { Project } from '@/services/projects';

export const PROFILE = {
  name: 'Tito Agudelo',
  brand: 'Dev With Tito',
  role: 'Lead Software Engineer',
  tagline:
    '12+ years building scalable full-stack and cloud solutions across web, mobile and serverless.',
  focus:
    'Specializing in AI-augmented delivery with Next.js, Node.js and GraphQL architectures.',
  stats: [
    { value: '125+', label: 'Projects' },
    { value: '100K+', label: 'Users' },
    { value: '12+', label: 'Years' },
  ],
} as const;

export const TIMELINE: ReadonlyArray<{ period: string; role: string; description: string }> = [
  {
    period: '2024 — Present',
    role: 'Lead Software Engineer',
    description:
      'Leading full-stack and AI-augmented delivery teams. Architecting Next.js + GraphQL platforms and integrating OpenAI, Claude and AWS Bedrock.',
  },
  {
    period: '2020 — 2024',
    role: 'Senior Full-Stack Engineer',
    description:
      'Shipped high-traffic e-commerce, marketplace and ticketing platforms. Owned scalability, observability and developer experience.',
  },
  {
    period: '2016 — 2020',
    role: 'Software Engineer',
    description:
      'Built end-to-end product features across React, Node.js, GraphQL and PostgreSQL. Introduced CI/CD and IaC patterns to multiple teams.',
  },
  {
    period: '2012 — 2016',
    role: 'Frontend Developer',
    description:
      'Crafted accessible, performant front-ends. Specialized in design-system thinking and component-driven development.',
  },
];

export const SKILL_GROUPS: ReadonlyArray<{ title: string; items: string[] }> = [
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'React Native', 'Expo'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'GraphQL', 'PostgreSQL', 'REST', 'NestJS', 'Prisma'],
  },
  {
    title: 'Cloud & DevOps',
    items: ['AWS', 'Azure', 'Docker', 'Terraform', 'GitHub Actions', 'Vercel'],
  },
  {
    title: 'AI & Automation',
    items: ['OpenAI', 'Claude', 'AWS Bedrock', 'LangChain', 'RAG', 'n8n'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'taskrabbit',
    title: 'TaskRabbit Marketplace',
    role: 'Senior Full-Stack Engineer',
    summary: 'Two-sided marketplace connecting taskers with customers in real time.',
    description:
      'Worked on matching algorithms, real-time messaging and payments at marketplace scale. Improved checkout reliability and search relevance.',
    stack: ['Next.js', 'Node.js', 'GraphQL', 'PostgreSQL', 'Redis'],
    highlights: [
      'Optimized matching to cut search-to-booking time',
      'Built real-time messaging with reliability guarantees',
      'Hardened payment flows and dispute handling',
    ],
  },
  {
    id: 'fanatics',
    title: 'Fanatics Sports E-Commerce',
    role: 'Senior Engineer',
    summary: 'High-traffic sports merchandise platform with personalized checkout.',
    description:
      'Owned high-traffic checkout, inventory and personalization features. Worked closely with merchandising and fraud teams.',
    stack: ['React', 'Node.js', 'AWS', 'GraphQL', 'PostgreSQL'],
    highlights: [
      'Reduced checkout latency under peak load',
      'Shipped personalization that lifted conversion',
      'Improved inventory accuracy across regions',
    ],
  },
  {
    id: 'gametime',
    title: 'Gametime Event Tickets',
    role: 'Mobile-First Engineer',
    summary: 'Mobile-first ticketing with dynamic pricing and live inventory.',
    description:
      'Built mobile-first flows for event discovery, dynamic pricing and real-time inventory. Focused on conversion and trust.',
    stack: ['React Native', 'Node.js', 'GraphQL', 'PostgreSQL'],
    highlights: [
      'Designed dynamic pricing UX',
      'Stabilized real-time inventory updates',
      'Improved push-driven re-engagement',
    ],
  },
  {
    id: 'food-is-good',
    title: 'Food is Good',
    role: 'Founding Engineer',
    summary: 'Food-tech MVP with ordering and partner integrations.',
    description:
      'Designed the data model and API surface for a food-tech MVP, including ordering flows, partner integrations and analytics.',
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'AWS'],
    highlights: [
      'Shipped MVP from zero to production',
      'Integrated multiple partner APIs',
      'Implemented analytics and feature flags',
    ],
  },
  {
    id: 'igrafx',
    title: 'iGrafx BPM',
    role: 'Software Engineer',
    summary: 'Enterprise process visualization and analytics.',
    description:
      'Built visualization and analytics features for an enterprise BPM suite, working with complex data models and large diagrams.',
    stack: ['React', 'TypeScript', 'D3', 'GraphQL'],
    highlights: [
      'Optimized rendering of large process diagrams',
      'Designed analytics dashboards used by enterprise customers',
      'Improved component reuse across the suite',
    ],
  },
];
