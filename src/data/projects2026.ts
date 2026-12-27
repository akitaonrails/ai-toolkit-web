// Public 2026 GitHub projects under github.com/akitaonrails (81 original repos + 8 maintained forks = 89).
// Snapshot fetched via GitHub API on 2026-12-26; excludes private repositories and untouched upstream mirrors.
import raw from './projects2026.json';
import type { Hue } from './site';

export interface ProjectEntry {
  name: string;
  stars: number;
  lang: string;
  fork?: boolean;
  created: string;
}

export interface ProjectCategory {
  id: 'agents' | 'frank' | 'gaming' | 'retro' | 'education' | 'benchmarks' | 'desktop' | 'sites';
  hue: Hue;
  page?: string;
  repos: ProjectEntry[];
}

const meta: Record<ProjectCategory['id'], { hue: Hue; page?: string }> = {
  agents: { hue: 'amethyst', page: '/workflow/' },
  frank: { hue: 'mauve', page: '/frank/' },
  gaming: { hue: 'copper', page: '/games/' },
  retro: { hue: 'cerulean', page: '/retro/' },
  education: { hue: 'patina', page: '/education/' },
  benchmarks: { hue: 'pennant', page: '/writing/' },
  desktop: { hue: 'jade', page: '/setup/' },
  sites: { hue: 'jade', page: '/book/' },
};

export const projects2026 = {
  snapshotDate: raw.snapshotDate,
  totalRepos: raw.totalRepos,
  totalStars: raw.totalStars,
  originals: raw.originals,
  forks: raw.forks,
  languagesCount: new Set(raw.categories.flatMap((c) => c.repos.map((r) => r.lang)).filter((l) => l !== 'Other')).size,
  githubAll: 'https://github.com/akitaonrails?tab=repositories',
  categories: raw.categories.map((c) => ({
    id: c.id as ProjectCategory['id'],
    ...meta[c.id as ProjectCategory['id']],
    repos: c.repos as ProjectEntry[],
  })) satisfies ProjectCategory[],
};

export const githubRepoUrl = (name: string) => `https://github.com/akitaonrails/${name}`;
