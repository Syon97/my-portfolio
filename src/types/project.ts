export interface ProjectFrontmatter {
  title: string;
  date: string;
  order: number;
  category: string;
  featured: boolean;
  summary: string;
  stack: string[];
  github?: string;
  demo?: string;
}

export interface Project extends ProjectFrontmatter {
  slug: string;
  content: string;
}
