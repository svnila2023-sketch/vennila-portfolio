import { Project, Skill, Experience, Education } from './types';

export const PERSONAL_INFO = {
  name: 'S. Vennila',
  role: 'Front-End Developer',
  tagline: 'Building responsive, modern, and user-friendly web experiences.',
  email: 'svnila2023@gmail.com',
  phone: '+91 8056762675',
  github: 'https://github.com/svnila2023-sketch',
  linkedin: 'https://www.linkedin.com/in/vennila-vennila-2513a1357?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
  about: `I am a passionate Front-End Developer and final-year Computer Science and Engineering student at Sardar Raja College of Engineering. I love creating clean, highly responsive, and user-friendly user interfaces. Having completed professional internships in both Frontend Development and Generative AI, I enjoy bridging the gap between elegant UI design and intelligence. My goal is to build state-of-the-art, AI-powered web applications using modern stacks like React, Vite, FastAPI, PostgreSQL, and the Gemini API.`,
};

export const PROJECTS: Project[] = [
  {
    id: 'ai-proposal-generator',
    title: 'AI Proposal & Quotation Generator',
    description: 'An AI-powered web application designed to automatically compile and generate professional business proposals and quotations based on specific client requirements. Features automatic PDF synthesis, secure client CRM tracking, and a comprehensive analytics control panel.',
    tech: ['React', 'Vite', 'FastAPI', 'Python', 'PostgreSQL', 'Gemini API', 'Axios', 'HTML5', 'CSS3'],
    features: [
      'AI-generated tailored business proposals',
      'Instant professional quotation compiling',
      'Interactive client management CRM module',
      'Dynamic high-fidelity PDF export',
      'Secure backend relational database',
      'Real-time responsive dashboard widgets',
      'Modern glassmorphism UI & interactive charts'
    ],
    githubUrl: 'https://github.com/svnila2023-sketch',
    demoUrl: '#',
  }
];

export const SKILLS: Skill[] = [
  // Frontend
  { name: 'React.js', level: 90, category: 'frontend' },
  { name: 'Vite', level: 92, category: 'frontend' },
  { name: 'JavaScript (ES6+)', level: 88, category: 'frontend' },
  { name: 'Tailwind CSS', level: 95, category: 'frontend' },
  { name: 'HTML5 & CSS3', level: 95, category: 'frontend' },
  { name: 'Responsive Design', level: 94, category: 'frontend' },
  { name: 'Bootstrap', level: 85, category: 'frontend' },
  
  // Backend / Database
  { name: 'Python', level: 82, category: 'backend' },
  { name: 'FastAPI', level: 80, category: 'backend' },
  { name: 'PostgreSQL', level: 78, category: 'backend' },
  { name: 'REST APIs & Axios', level: 88, category: 'backend' },

  // AI & Innovation
  { name: 'Generative AI Concepts', level: 85, category: 'ai' },
  { name: 'Gemini API', level: 88, category: 'ai' },

  // Tools
  { name: 'Git & GitHub', level: 87, category: 'tools' },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-genai',
    role: 'Generative AI Intern',
    company: 'Self-Directed / Industry Project Focus',
    duration: '15 Days',
    description: 'Developed an end-to-end AI Proposal and Quotation Generator using Generative AI models and standard full-stack components.',
    bullets: [
      'Engineered prompting pipelines using Gemini API to auto-create client-facing material based on high-level goals.',
      'Designed and coded a beautiful responsive glassmorphism web interface using React and Tailwind CSS.',
      'Coded robust FastAPI backend endpoints to handle multi-step PDF generation and dynamic pricing algorithms.'
    ]
  },
  {
    id: 'exp-frontend',
    role: 'Frontend Development Intern',
    company: 'Qbatsclay',
    duration: '15 Days',
    description: 'Worked directly on production-level UI layouts, refining responsive components and maintaining best practices.',
    bullets: [
      'Translated wireframes and Figma designs into responsive pixel-perfect frontend pages using React, Vite, and Tailwind.',
      'Optimized site speed and page load performance by refactoring state architecture and image asset sizes.',
      'Ensured seamless cross-browser layout consistency and standard touch targets for mobile responsiveness.'
    ]
  }
];

export const EDUCATION: Education = {
  degree: 'Bachelor of Engineering (B.E.)',
  major: 'Computer Science and Engineering',
  school: 'Sardar Raja College of Engineering',
  status: 'Final Year Student'
};

export const SOFT_SKILLS = [
  'Communication',
  'Leadership',
  'Quick Learner',
  'Teamwork',
  'Problem Solving',
  'Time Management',
  'Critical Thinking',
  'Adaptability'
];
