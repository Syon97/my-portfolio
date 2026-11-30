import type { Project, ProjectFrontmatter } from '../types/project';

// Auto-import all .md files as raw strings at build time
const markdownFiles = import.meta.glob('../content/projects/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function parseFrontmatter(raw: string): { data: Record<string, unknown>; content: string } {
  // Normalize Windows (\r\n) and Unix (\n) line endings
  const normalized = raw.replace(/\r\n/g, '\n').trim();
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);

  if (!match) {
    return { data: {}, content: normalized };
  }

  const [, yamlBlock, content] = match;
  const data: Record<string, unknown> = {};

  for (const line of yamlBlock.split('\n')) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;

    const key = line.slice(0, colonIndex).trim();
    const rawValue = line.slice(colonIndex + 1).trim();

    if (!key) continue;

    // Parse arrays like ["React", "TypeScript"]
    if (rawValue.startsWith('[') && rawValue.endsWith(']')) {
      try {
        data[key] = JSON.parse(rawValue);
      } catch {
        data[key] = [];
      }
      continue;
    }

    // Parse booleans
    if (rawValue === 'true' || rawValue === 'false') {
      data[key] = rawValue === 'true';
      continue;
    }

    // Parse numbers
    if (/^-?\d+(\.\d+)?$/.test(rawValue)) {
      data[key] = Number(rawValue);
      continue;
    }

    // Strip surrounding quotes from strings
    data[key] = rawValue.replace(/^["']|["']$/g, '');
  }

  return { data, content: content.trim() };
}

export type SortMode = 'order' | 'newest' | 'oldest';

export function getAllProjects(sortBy: SortMode = 'order'): Project[] {
  const projects: Project[] = Object.entries(markdownFiles).map(([path, raw]) => {
    const slug = path.split('/').pop()?.replace(/\.md$/, '') ?? 'project';
    const { data, content } = parseFrontmatter(raw);

    const frontmatter: ProjectFrontmatter = {
      title: String(data.title ?? slug),
      date: String(data.date ?? '1970-01-01'),
      order: typeof data.order === 'number' ? data.order : 999,
      category: String(data.category ?? 'General'),
      featured: Boolean(data.featured),
      summary: String(data.summary ?? ''),
      stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
      github: data.github ? String(data.github) : undefined,
      demo: data.demo ? String(data.demo) : undefined,
    };

    return {
      slug,
      ...frontmatter,
      content,
    };
  });

  return projects.sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
    if (sortBy === 'oldest') {
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    }
    // Default 'order': featured/order first, then newest date as tiebreaker
    if (a.order !== b.order) return a.order - b.order;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

export function getCategories(projects: Project[]): string[] {
  const unique = new Set(projects.map((p) => p.category));
  return ['All', ...Array.from(unique)];
}
