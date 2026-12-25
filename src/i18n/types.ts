export type Locale = 'en' | 'es';

export type Period = { start: string; end: string | null }; // 'MM/YYYY'; null = present

export type Experience = {
  role: string;
  company: string;
  engagement?: string; // contract type, shown after the company
  period: Period;
  location: string;
  items: { title?: string; text: string }[]; // title = project name, shown in bold
  stack?: string; // tools listed after ui.environment
};

export type FeaturedProject = {
  id: 'pos-fiserv' | 'dte-sv' | 'infile-digifact' | 'superpaco-pos-offline'
    | 'fevexpo' | 'grain-portal' | 'oca-contributions';
  title: string;
  company: string;
  summary: string;
  tags: string[];
  link?: string; // only oca-contributions
};

export type Course = {
  title: string;
  provider: string;
  start?: string; // 'MM/YYYY'
  end?: string; // 'MM/YYYY'
  status: 'completed' | 'in-progress';
  summary: string;
};

export type Content = {
  meta: { title: string; description: string; ogImageAlt: string };
  ui: Record<'about' | 'projects' | 'experience' | 'skills' | 'education' | 'courses'
    | 'contact' | 'email' | 'downloadCv' | 'present' | 'inProgress' | 'completed'
    | 'toggleTheme' | 'switchLanguage' | 'environment', string>;
  headline: string;
  about: string[]; // paragraphs
  featured: FeaturedProject[];
  experience: Experience[]; // CV order
  skills: { group: string; items: string[] }[];
  education: { degree: string; school: string; period: Period; location: string; summary: string }[];
  courses: Course[]; // CV order
  cvPdf: string; // path under public/, without the base
};
