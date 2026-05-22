import type { Skill, Project, Experience, NavLink } from '@/types';

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const skills: Skill[] = [
  { name: 'React', level: 95, category: 'frontend' },
  { name: 'TypeScript', level: 90, category: 'frontend' },
  { name: 'Next.js', level: 85, category: 'frontend' },
  { name: 'Tailwind CSS', level: 92, category: 'frontend' },
  { name: 'Vue.js', level: 75, category: 'frontend' },
  { name: 'Node.js', level: 88, category: 'backend' },
  { name: 'Express', level: 82, category: 'backend' },
  { name: 'PostgreSQL', level: 78, category: 'backend' },
  { name: 'GraphQL', level: 80, category: 'backend' },
  { name: 'MongoDB', level: 75, category: 'backend' },
  { name: 'Git', level: 92, category: 'tools' },
  { name: 'Docker', level: 70, category: 'tools' },
  { name: 'AWS', level: 65, category: 'tools' },
  { name: 'Figma', level: 80, category: 'tools' },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with real-time inventory management, payment integration, and an advanced analytics dashboard.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    gradient: 'from-indigo-500 to-purple-600',
  },
  {
    id: 2,
    title: 'AI Task Manager',
    description: 'Smart productivity app that uses AI to prioritize tasks, predict deadlines, and provide personalized workflow recommendations.',
    tags: ['Next.js', 'OpenAI', 'TypeScript', 'Prisma'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 3,
    title: 'Real-time Chat App',
    description: 'Scalable messaging platform supporting group channels, direct messages, file sharing, and video calls with end-to-end encryption.',
    tags: ['React', 'Socket.io', 'Redis', 'WebRTC'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    gradient: 'from-rose-500 to-pink-600',
  },
  {
    id: 4,
    title: 'DevOps Dashboard',
    description: 'Centralized monitoring platform for tracking deployments, server metrics, CI/CD pipelines, and infrastructure health in real-time.',
    tags: ['Vue.js', 'Docker', 'Grafana', 'Kubernetes'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 5,
    title: 'Design System Library',
    description: 'Comprehensive UI component library with 60+ accessible components, design tokens, Storybook documentation, and automated testing.',
    tags: ['React', 'Storybook', 'Radix UI', 'Jest'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
    gradient: 'from-sky-500 to-blue-600',
  },
  {
    id: 6,
    title: 'Crypto Portfolio Tracker',
    description: 'Real-time cryptocurrency portfolio tracker with price alerts, portfolio analytics, tax reporting, and multi-exchange integration.',
    tags: ['React', 'GraphQL', 'WebSockets', 'D3.js'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
    gradient: 'from-violet-500 to-indigo-600',
  },
];

export const experiences: Experience[] = [
  {
    id: 1,
    role: 'Senior Frontend Engineer',
    company: 'Vercel',
    period: '2022 — Present',
    description: [
      'Led the redesign of the deployment dashboard, improving load time by 40% and increasing user engagement.',
      'Architected a new component library used across 5 product teams with 95% adoption rate.',
      'Mentored a team of 4 junior engineers and conducted bi-weekly code review sessions.',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Turborepo'],
  },
  {
    id: 2,
    role: 'Full Stack Developer',
    company: 'Stripe',
    period: '2020 — 2022',
    description: [
      'Built and maintained payment integration APIs handling $2M+ in daily transactions.',
      'Reduced API response time by 35% through database query optimization and caching strategies.',
      'Developed internal tooling that automated 60% of manual reconciliation tasks.',
    ],
    technologies: ['Node.js', 'React', 'PostgreSQL', 'Redis'],
  },
  {
    id: 3,
    role: 'Frontend Developer',
    company: 'Figma',
    period: '2018 — 2020',
    description: [
      'Implemented real-time collaboration features using WebSockets for 10K+ simultaneous users.',
      'Built the plugin marketplace from scratch, onboarding 500+ third-party plugins in first 6 months.',
      'Improved application performance by 25% through strategic code splitting and lazy loading.',
    ],
    technologies: ['React', 'WebSockets', 'Canvas API', 'GraphQL'],
  },
];
