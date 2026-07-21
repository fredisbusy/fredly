// 사이트 기본 정보
export const SITE_TITLE = 'by Fred';
export const SITE_DESCRIPTION = `백엔드 엔지니어의 시선으로 AI를 해석하고 기록합니다.
대규모 시스템 설계 경험 위에 머신러닝과 LLM을 더해, 실무와 이론의 경계를 넘나드는 엔지니어링 인사이트를 나눕니다.`;
export const SITE_DESCRIPTION_EN = `AI and engineering notes from a backend engineer's perspective.
Practical insights connecting large-scale systems, machine learning, and LLMs.`;
export const SITE_URL = 'https://blog.byfred.io';
export const AUTHOR_NAME = 'Fred';
export const AUTHOR_EMAIL = 'fred@byfred.io';
export const RESUME_URL = '/about/';

// 소셜 링크 타입 정의
export interface SocialLinks {
  github: string;
  linkedin: string;
}

export const SOCIAL_LINKS: SocialLinks = {
  github: 'suites',
  linkedin: 'fredyoons',
};

// 카테고리 타입 정의
export interface Category {
  name: string;
  slug: string;
  background: string;
  foreground: string;
  icon: string;
  link: string;
}

export const CATEGORIES: readonly Category[] = [
  {
    name: 'Backend',
    slug: 'backend',
    background: '#2B3A4D',
    foreground: '#82AAFF',
    icon: '🏗️',
    link: '/category/backend/',
  },
  {
    name: 'AI Engineering',
    slug: 'ai-engineering',
    background: '#33443A',
    foreground: '#C3E88D',
    icon: '🧠',
    link: '/category/ai-engineering/',
  },
  {
    name: 'Computer Science',
    slug: 'cs',
    background: '#4A432E',
    foreground: '#FFCB6B',
    icon: '💻',
    link: '/category/cs/',
  },
  {
    name: 'Dev Log',
    slug: 'dev-log',
    background: '#403449',
    foreground: '#C792EA',
    icon: '📝',
    link: '/category/dev-log/',
  },
] as const;

// 카테고리 타입 추론
export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

export const GISCUS_CONFIG = {
  repo: 'suites/fredly',
  repoId: 'MDEwOlJlcG9zaXRvcnkxOTY4MzM1MjI=',
  category: 'Announcements',
  categoryId: 'DIC_kwDOC7tw8s4C0k6W',
  mapping: 'pathname',
  strict: '0',
  reactionsEnabled: '1',
  emitMetadata: '1',
  inputPosition: 'top',
  theme: 'noborder_light',
  lang: 'ko',
} as const;
