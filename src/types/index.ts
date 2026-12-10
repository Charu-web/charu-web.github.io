export interface FeaturedProject {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  githubUrl?: string;
  imageUrl?: string;
}

export type ProjectClassification =
  | 'Personal Project'
  | 'Client Project'
  | 'Company Work'
  | 'Experimental Project';

export interface MoreProject {
  id: string;
  title: string;
  classification: ProjectClassification;
  context?: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  period: string;
}

export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  description: string;
  skills: string[];
}
