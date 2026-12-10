import type {
  FeaturedProject,
  SkillCategory,
  ExperienceItem,
  EducationItem,
} from '../types';

export const PERSONAL_INFO = {
  name: 'Charu Sonker',
  title: 'Full Stack Web Developer',
  email: 'csonker04@gmail.com',
  phone: '+91-9196878617',
  github: 'https://github.com/Charu-web',
  linkedin: 'https://www.linkedin.com/in/charu-sonker-196910250',
  location: 'Lucknow, India',
};

export const ALL_PROJECTS: FeaturedProject[] = [
  {
    id: 'nexus360-crm',
    title: 'Nexus360 CRM',
    category: 'Full Stack Application',
    description:
      'A role-based CRM application featuring Admin, Operations and Agent access, authentication, lead management, search, filtering and status tracking.',
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT Authentication',
      'REST APIs',
    ],
    liveUrl: 'https://nexus360-crm.vercel.app/',
    githubUrl: 'https://github.com/Charu-web/dsa-crm',
    imageUrl: './images/projects/nexus360-crm.png',
  },
  {
    id: 'fruits-and-nuts',
    title: 'Fruits & Nuts E-commerce',
    category: 'E-Commerce Platform',
    description:
      'An e-commerce experience featuring product pack options, a four-step hamper builder, persistent cart, WhatsApp checkout and promotional code validation.',
    technologies: [
      'Next.js 15',
      'TypeScript',
      'Tailwind CSS',
      'Prisma ORM',
      'PostgreSQL',
    ],
    liveUrl: 'https://fruitsandnuts.co.in/',
    githubUrl: 'https://github.com/Charu-web/fruits-and-nuts-platform',
    imageUrl: './images/projects/fruits-and-nuts-ui.jpg',
  },
  {
    id: 'sketch-duel-ai',
    title: 'Sketch Duel AI',
    category: 'Real-Time Web Application',
    description:
      'A real-time multiplayer drawing application featuring room synchronisation, lobby matchmaking, Canvas brush controls, touch input and MongoDB persistence.',
    technologies: [
      'React.js',
      'Node.js',
      'Socket.io',
      'Canvas',
      'OpenAI API',
      'JWT Authentication',
    ],
    liveUrl: 'https://sketch-duel-ai-doodle-battles.vercel.app/',
    githubUrl: 'https://github.com/Charu-web/sketch-duel-ai-doodle-battles',
    imageUrl: './images/projects/doodle-duel-ai.png',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'volna-technologies',
    company: 'Volna Technologies',
    role: 'Web Developer',
    period: '2025–2026',
    responsibilities: [
      'Calory Hive: Built responsive UI/UX, React.js frontend interfaces, and Node.js/Express.js backend services.',
      'Pet Engine: Developed animated frontend views and interactive UI components for an AI-focused web application.',
      'Implemented REST API integrations, MongoDB data persistence, and authentication-related backend workflows.',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Authentication'],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'btech-eee',
    degree: 'B.Tech',
    field: 'Electrical and Electronics Engineering',
    institution: 'Galgotias College of Engineering and Technology',
    period: '2023–2026',
  },
  {
    id: 'diploma-cse',
    degree: 'Diploma',
    field: 'Computer Science Engineering',
    institution: 'Glocal University',
    period: '2020–2022',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    number: '01',
    title: 'Frontend',
    description: 'User interfaces & responsive web design',
    skills: [
      'React.js',
      'Next.js 15',
      'JavaScript ES6+',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Bootstrap',
    ],
  },
  {
    id: 'backend',
    number: '02',
    title: 'Backend',
    description: 'Server logic, APIs & real-time systems',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT Authentication',
      'RBAC',
      'Socket.io',
    ],
  },
  {
    id: 'database',
    number: '03',
    title: 'Database',
    description: 'Relational & document data modeling',
    skills: ['MongoDB', 'Mongoose', 'PostgreSQL', 'Prisma ORM', 'SQL'],
  },
  {
    id: 'tools',
    number: '04',
    title: 'Tools',
    description: 'Version control, testing & deployment',
    skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vercel', 'Netlify', 'Hostinger'],
  },
  {
    id: 'additional',
    number: '05',
    title: 'Additional',
    description: 'Systems programming & AI integration',
    skills: ['C++', 'OpenAI API Integration'],
  },
];
