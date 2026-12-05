export interface NavItem {
  id: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  imageUrl: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  isPlaceholder?: boolean;
  placeholderNote?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  badge: string;
  subtitle: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  description: string;
  isPlaceholder?: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  badge: string;
  summary: string;
  highlights: string[];
  tags: string[];
  icon: 'trophy' | 'shield' | 'award';
}

export const SITE_URL = 'https://my-portfolio-neon-omega-80.vercel.app/';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
];

export const CONTACT_INFO = {
  email: 'chippaaaryan@gmail.com',
  github: 'https://github.com/Aaryan08-web',
  linkedin: 'https://in.linkedin.com/in/aashishchippa786108',
  leetcode: 'https://leetcode.com/u/aaryan_8/',
} as const;

export const HERO_DATA = {
  name: 'Aashish Chippa',
  tagline: 'Full-Stack Developer | Cybersecurity Enthusiast | AI Explorer',
  headlinePrefix: 'I build practical software across ',
  headlineAccent: 'Full-Stack, AI & Security',
  headlineSuffix: '.',
  introParagraphs: [
    'Computer Science Engineering student from India focused on taking ideas from concept to working, reliable applications.',
    'Exploring the intersection of Full-Stack Development, Cybersecurity, and Artificial Intelligence while strengthening core foundations in Data Structures, Algorithms, and UI/UX Design.',
  ],
};

export const ABOUT_DATA = {
  location: 'Pune, India',
  role: 'Computer Science Engineering Student',
  statusBadge: 'Open to collaborate',
  paragraphs: [
    "I'm a Computer Science Engineering student from India interested in Full-Stack Development, Cybersecurity, Artificial Intelligence, and applying AI to real-world security challenges.",
    'I enjoy designing clean user interfaces and engineering end-to-end applications—from responsive React frontends and RESTful APIs to databases—while continuously sharpening my problem-solving skills in Data Structures and Algorithms.',
  ],
  interests: [
    'Full-Stack Development',
    'Cybersecurity',
    'Artificial Intelligence',
    'AI in Cybersecurity',
    'Data Structures & Algorithms',
    'UI/UX Design',
  ],
  facts: [
    { label: 'Location', value: 'Pune, India' },
    { label: 'Focus', value: 'Full-Stack, Cybersecurity & AI' },
    { label: 'Core Practice', value: 'DSA (C++), System Design & UI/UX' },
    { label: 'Status', value: 'CSE Student · Open to Opportunities' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'veloura',
    title: 'Veloura',
    subtitle: 'Full-Stack E-commerce Platform',
    category: 'Full-Stack E-Commerce',
    description:
      'Modern full-stack e-commerce platform featuring product catalog, search and filtering, persistent cart and wishlist, JWT authentication, Razorpay checkout, an AI shopping assistant, and an admin management dashboard.',
    imageUrl:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    tags: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Tailwind CSS',
      'AWS',
    ],
    githubUrl: 'https://github.com/Aaryan08-web/veloura-ecommerce-website',
    placeholderNote:
      'AWS EC2 demo endpoint listed in repository README is currently offline; add an active HTTPS live URL when redeployed.',
  },
  {
    id: 'atmosiq',
    title: 'ATmosIQ',
    subtitle: 'Environmental Intelligence Platform',
    category: 'AI & Geospatial Intelligence',
    description:
      'AI-powered environmental intelligence and risk monitoring platform for India integrating NASA FIRMS active fire detections, Copernicus atmospheric air-quality forecasts, Global Forest Watch alerts, and Gemini spatial risk synthesis.',
    imageUrl:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    tags: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Express.js',
      'SQLite',
      'Leaflet',
      'Google Gemini',
    ],
    githubUrl: 'https://github.com/Aaryan08-web/ATmosIQ',
    placeholderNote: 'Add deployed live demo URL once hosted.',
  },
  {
    id: 'payshield',
    title: 'PAYSHIELD',
    subtitle: 'Agentic Guardian for Real-Time Payment Scam Interception',
    category: 'FinTech & AI Security',
    description:
      'Agentic guardian designed for real-time payment scam interception and digital transaction safety. [Placeholder: Add detailed feature summary, verified tech stack, and repository/demo links.]',
    imageUrl:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    tags: ['FinTech', 'Payment Security', 'Placeholder: Tech Stack'],
    isPlaceholder: true,
    placeholderNote:
      'Repository and live deployment details were not publicly available—update GitHub URL, live demo URL, and verified technologies.',
  },
  {
    id: 'feederplus',
    title: 'FeederPlus',
    subtitle: 'Metro / Hackathon Project',
    category: 'Hackathon Project',
    description:
      'Metro and commuter-oriented hackathon project developed under rapid team constraints. [Placeholder: Add problem statement, core features, verified tech stack, and repository/demo links.]',
    imageUrl:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
    tags: ['Metro / Mobility', 'Hackathon', 'Placeholder: Tech Stack'],
    isPlaceholder: true,
    placeholderNote:
      'Repository and live deployment details were not publicly available—update GitHub URL, live demo URL, and verified technologies.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    badge: 'PROGRAMMING',
    subtitle: 'Core Languages & DSA',
    description:
      'Strong programming fundamentals used for algorithmic problem solving, backend services, and web development.',
    skills: ['C++', 'Python', 'Java', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    badge: 'CLIENT UI',
    subtitle: 'Responsive Interfaces & Design',
    description:
      'Building accessible, responsive, and typed user interfaces with modern React architecture and utility-first styling.',
    skills: ['HTML', 'CSS', 'React', 'TypeScript', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    id: 'backend',
    title: 'Backend',
    badge: 'APIS & SERVICES',
    subtitle: 'Server Logic & REST APIs',
    description:
      'Developing structured REST APIs, authentication flows, and scalable backend services across Node.js and Python.',
    skills: ['Node.js', 'Express.js', 'FastAPI'],
  },
  {
    id: 'databases',
    title: 'Databases',
    badge: 'DATA LAYER',
    subtitle: 'Relational & Document Stores',
    description:
      'Designing schemas and managing persistent application data across SQL and NoSQL database engines.',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    badge: 'WORKFLOW & CLOUD',
    subtitle: 'Version Control, Design & Cloud',
    description:
      'Managing source control, interface prototyping, and cloud infrastructure for reliable application delivery.',
    skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'AWS', 'Google Cloud'],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'btech-cse',
    period: '2022 — 2026 [Placeholder — verify years]',
    degree: 'Bachelor of Technology, Computer Science Engineering',
    institution: '[Placeholder: Add College / University Name]',
    description:
      'Coursework in Data Structures & Algorithms, Computer Networks, Operating Systems, Database Management, and Software Engineering.',
    isPlaceholder: true,
  },
  {
    id: 'higher-secondary',
    period: '2020 — 2022 [Placeholder — verify years]',
    degree: 'Higher Secondary Education',
    institution: '[Placeholder: Add School Name]',
    description:
      'Focused on Mathematics, Physics, and Computer Science fundamentals.',
    isPlaceholder: true,
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'algoverse-26',
    title: "Algoverse'26 — Hackathon Finalist",
    badge: 'Hackathon Finalist',
    summary:
      "Reached the finalist stage of Algoverse'26, working under real-world hackathon constraints to develop and present a technology-driven solution.",
    highlights: [
      'Collaborated under strict time and technical constraints from ideation to working prototype.',
      'Engineered and presented a complete technology-driven solution to the judging panel.',
    ],
    tags: ['Finalist', 'Software Engineering', 'Problem Solving'],
    icon: 'trophy',
  },
  {
    id: 'kurukshetra-2026',
    title: 'Kurukshetra 2026 — National Hackathon Finalist',
    badge: 'National Hackathon Finalist',
    summary:
      'Secured a place among the finalists by developing an innovative FinTech solution focused on digital payment security and real-world financial challenges.',
    highlights: [
      'Designed an innovative FinTech approach addressing digital payment security risks.',
      'Shortlisted among national-level finalist teams for practical impact and execution.',
    ],
    tags: ['National Finalist', 'FinTech', 'Payment Security'],
    icon: 'shield',
  },
  {
    id: 'dehradun-2026',
    title: 'Dehradun 2026 — National Hackathon Participant',
    badge: 'National Hackathon Participant',
    summary:
      'Participated in a national-level hackathon bringing together students from across India, collaborating on FinTech solutions focused on digital transaction security and financial technology.',
    highlights: [
      'Collaborated with student developers from across India on digital transaction security.',
      'Built and iterated on FinTech prototypes targeting safer financial workflows.',
    ],
    tags: ['National Level', 'FinTech', 'Transaction Security'],
    icon: 'award',
  },
];
