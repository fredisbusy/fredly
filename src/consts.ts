// 사이트 기본 정보
export const SITE_TITLE = 'by Fred';
export const SITE_DESCRIPTION =
  '백엔드 엔지니어의 시선으로 AI와 대규모 시스템을 해석하고, 실무와 이론을 잇는 엔지니어링 인사이트를 기록합니다.';
export const SITE_DESCRIPTION_EN =
  'AI and systems notes from a backend engineer, bridging practice and theory.';
export const SITE_URL = 'https://blog.byfred.io';
export const AUTHOR_NAME = 'Fred';
export const AUTHOR_EMAIL = 'fred@byfred.io';
export const RESUME_URL = '/about/';
export const SEO_DESCRIPTION_MAX_LENGTH = 80;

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
  description: string;
  descriptionEn: string;
  background: string;
  foreground: string;
  icon: string;
  link: string;
}

export const CATEGORIES: readonly Category[] = [
  {
    name: 'Backend',
    slug: 'backend',
    description: '백엔드 아키텍처, 분산 시스템, 데이터베이스와 실무 운영 경험을 깊이 있게 다룹니다.',
    descriptionEn: 'Backend architecture, distributed systems, databases, and production lessons.',
    background: '#2B3A4D',
    foreground: '#82AAFF',
    icon: '🏗️',
    link: '/category/backend/',
  },
  {
    name: 'AI Engineering',
    slug: 'ai-engineering',
    description: '머신러닝, LLM과 에이전트 시스템을 백엔드 엔지니어의 관점에서 실험하고 분석합니다.',
    descriptionEn: 'Practical explorations of machine learning, LLMs, and agent systems.',
    background: '#33443A',
    foreground: '#C3E88D',
    icon: '🧠',
    link: '/category/ai-engineering/',
  },
  {
    name: 'Computer Science',
    slug: 'cs',
    description: '알고리즘, 자료구조와 컴퓨터 과학의 핵심 원리를 코드와 실무 사례로 설명합니다.',
    descriptionEn: 'Algorithms, data structures, and computer science explained through code.',
    background: '#4A432E',
    foreground: '#FFCB6B',
    icon: '💻',
    link: '/category/cs/',
  },
  {
    name: 'Dev Log',
    slug: 'dev-log',
    description: '개발 도구, 사이드 프로젝트와 문제 해결 과정에서 얻은 시행착오와 배움을 기록합니다.',
    descriptionEn: 'Notes on developer tools, side projects, and lessons from solving problems.',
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
