export interface Project {
  id: string;
  title: string;
  description: string;
  image?: string;
  tech: string[];
  features: string[];
  githubUrl: string;
  demoUrl: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100 for progress bars
  category: 'frontend' | 'backend' | 'tools' | 'ai';
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
  bullets: string[];
}

export interface Education {
  degree: string;
  major: string;
  school: string;
  status: string;
}
