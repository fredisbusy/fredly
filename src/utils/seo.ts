import {
  SEO_DESCRIPTION_MAX_LENGTH,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
} from '@/consts';
import type { SEOProps } from '@/types';

export function normalizeSEODescription(
  description: string,
  maxLength: number = SEO_DESCRIPTION_MAX_LENGTH,
): string {
  const normalized = description.replace(/\s+/g, ' ').trim();
  const characters = Array.from(normalized);

  if (characters.length <= maxLength) return normalized;

  const suffix = '...';
  const rawExcerpt = characters.slice(0, maxLength - suffix.length).join('');
  const wordBoundaryExcerpt = rawExcerpt.replace(/\s+\S*$/, '').trimEnd();
  const excerpt = wordBoundaryExcerpt || rawExcerpt.trimEnd();

  return `${excerpt}${suffix}`;
}

/**
 * SEO 메타데이터 생성
 */
export function generateSEO(props: Partial<SEOProps> = {}): Required<SEOProps> {
  const {
    title,
    description = SITE_DESCRIPTION,
    canonical,
    image,
    type = 'website',
  } = props;

  const fullTitle = title ? `${title} | ${SITE_TITLE}` : SITE_TITLE;
  const fullDescription = normalizeSEODescription(description);
  const fullCanonical = canonical || SITE_URL;
  const fullImage = image
    ? image.startsWith('http')
      ? image
      : `${SITE_URL}${image.startsWith('/') ? image : `/${image}`}`
    : `${SITE_URL}/images/ogp-large.png`;

  return {
    title: fullTitle,
    description: fullDescription,
    canonical: fullCanonical,
    image: fullImage,
    type,
  };
}

/**
 * 페이지 제목 생성
 */
export function generatePageTitle(title?: string): string {
  return title ? `${title} | ${SITE_TITLE}` : SITE_TITLE;
}

/**
 * Open Graph 이미지 URL 생성
 */
export function generateOGImageUrl(title?: string): string {
  if (!title) return `${SITE_URL}/images/ogp-large.png`;

  // 제목이 있으면 동적 OG 이미지 생성 (향후 구현)
  const encodedTitle = encodeURIComponent(title);
  return `${SITE_URL}/api/og?title=${encodedTitle}`;
}
