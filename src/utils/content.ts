import aboutRaw from '../content/about.md?raw';

export interface ProfileData {
  name: string;
  role: string;
  location: string;
  email: string;
  availability: string;
  github?: string;
  linkedin?: string;
  bioContent: string;
}

export interface ExperienceItem {
  slug: string;
  role: string;
  company: string;
  period: string;
  location: string;
  order: number;
  content: string;
}

function parseYamlAndBody(raw: string): { data: Record<string, string>; content: string } {
  const normalized = raw.replace(/\r\n/g, '\n').trim();
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {}, content: normalized };

  const [, yamlBlock, content] = match;
  const data: Record<string, string> = {};

  for (const line of yamlBlock.split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
    if (key) data[key] = val;
  }

  return { data, content: content.trim() };
}

export function getProfile(): ProfileData {
  const { data, content } = parseYamlAndBody(aboutRaw);
  return {
    name: data.name ?? 'Your Name',
    role: data.role ?? 'Software Developer',
    location: data.location ?? '',
    email: data.email ?? 'hello@example.com',
    availability: data.availability ?? 'Available for work',
    github: data.github,
    linkedin: data.linkedin,
    bioContent: content,
  };
}

const expFiles = import.meta.glob('../content/experience/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export function getExperience(): ExperienceItem[] {
  return Object.entries(expFiles)
    .map(([path, raw]) => {
      const slug = path.split('/').pop()?.replace(/\.md$/, '') ?? 'exp';
      const { data, content } = parseYamlAndBody(raw);
      return {
        slug,
        role: data.role ?? 'Role',
        company: data.company ?? 'Company',
        period: data.period ?? '',
        location: data.location ?? '',
        order: Number(data.order ?? 999),
        content,
      };
    })
    .sort((a, b) => a.order - b.order);
}
