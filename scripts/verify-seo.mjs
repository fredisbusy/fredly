import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const DIST_DIR = path.resolve('dist');
const SITE_ORIGIN = 'https://blog.byfred.io';
const DESCRIPTION_LIMIT = 80;
const errors = [];

function fail(message) {
  errors.push(message);
}

function read(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

function pngDimensions(filePath) {
  const image = fs.readFileSync(filePath);
  const pngSignature = Buffer.from([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
  ]);

  if (!image.subarray(0, pngSignature.length).equals(pngSignature)) return null;

  return {
    width: image.readUInt32BE(16),
    height: image.readUInt32BE(20),
  };
}

function matches(source, pattern) {
  return [...source.matchAll(pattern)];
}

function attribute(tag, name) {
  return tag.match(new RegExp(`${name}="([^"]*)"`))?.[1] || '';
}

function tags(html, tagName) {
  return matches(
    html,
    new RegExp(`<${tagName}\\b(?:[^>"']|"[^"]*"|'[^']*')*>`, 'g'),
  ).map((match) => match[0]);
}

function tagByAttribute(html, tagName, attributeName, value) {
  return tags(html, tagName).filter(
    (tag) => attribute(tag, attributeName) === value,
  );
}

function decodeHtml(value) {
  const namedEntities = {
    amp: '&',
    apos: "'",
    gt: '>',
    lt: '<',
    quot: '"',
  };

  return value.replace(
    /&(#x[\da-f]+|#\d+|amp|apos|gt|lt|quot);/gi,
    (_, entity) => {
      if (entity.startsWith('#x'))
        return String.fromCodePoint(Number.parseInt(entity.slice(2), 16));
      if (entity.startsWith('#'))
        return String.fromCodePoint(Number.parseInt(entity.slice(1), 10));
      return namedEntities[entity.toLowerCase()] || _;
    },
  );
}

function localHtmlPath(url) {
  const { pathname } = new URL(url);
  return path.join(DIST_DIR, pathname.replace(/^\//, ''), 'index.html');
}

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(entryPath) : [entryPath];
  });
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('dist 디렉터리가 없습니다. 먼저 pnpm build를 실행하세요.');
  process.exit(1);
}

const sitemapIndexPath = path.join(DIST_DIR, 'sitemap-index.xml');
const sitemapPath = path.join(DIST_DIR, 'sitemap-0.xml');
const robotsPath = path.join(DIST_DIR, 'robots.txt');
const rssPath = path.join(DIST_DIR, 'rss.xml');
const faviconPath = path.join(DIST_DIR, 'android-chrome-192x192.png');

for (const requiredPath of [
  sitemapIndexPath,
  sitemapPath,
  robotsPath,
  rssPath,
  faviconPath,
]) {
  if (!fs.existsSync(requiredPath)) fail(`필수 SEO 파일 누락: ${requiredPath}`);
}

if (errors.length === 0) {
  const sitemapIndex = read(sitemapIndexPath);
  const expectedSitemapUrl = `${SITE_ORIGIN}/sitemap-0.xml`;
  if (!sitemapIndex.includes(`<loc>${expectedSitemapUrl}</loc>`)) {
    fail(`sitemap index가 ${expectedSitemapUrl}을 가리키지 않습니다.`);
  }

  const sitemap = read(sitemapPath);
  const sitemapUrls = matches(sitemap, /<loc>([^<]+)<\/loc>/g).map(
    (match) => match[1],
  );
  const sitemapSet = new Set(sitemapUrls);
  const titleOwners = new Map();
  const htmlFiles = walk(DIST_DIR).filter((filePath) =>
    filePath.endsWith('/index.html'),
  );

  if (sitemapSet.size !== sitemapUrls.length)
    fail('sitemap에 중복 URL이 있습니다.');
  if (htmlFiles.length !== sitemapUrls.length) {
    fail(
      `생성 HTML(${htmlFiles.length})과 sitemap URL(${sitemapUrls.length}) 수가 다릅니다.`,
    );
  }

  for (const pageUrl of sitemapUrls) {
    const parsedUrl = new URL(pageUrl);
    if (parsedUrl.origin !== SITE_ORIGIN)
      fail(`잘못된 sitemap origin: ${pageUrl}`);

    const htmlPath = localHtmlPath(pageUrl);
    if (!fs.existsSync(htmlPath)) {
      fail(`sitemap URL에 대응하는 HTML 누락: ${pageUrl}`);
      continue;
    }

    const html = read(htmlPath);
    const titleMatches = matches(html, /<title>([^<]+)<\/title>/g);
    const descriptionTags = tagByAttribute(html, 'meta', 'name', 'description');
    const canonicalTags = tagByAttribute(html, 'link', 'rel', 'canonical');
    const ogUrlTags = tagByAttribute(html, 'meta', 'property', 'og:url');
    const ogDescriptionTags = tagByAttribute(
      html,
      'meta',
      'property',
      'og:description',
    );
    const ogImageTags = tagByAttribute(html, 'meta', 'property', 'og:image');
    const robotsTags = tagByAttribute(html, 'meta', 'name', 'robots');
    const rssTags = tagByAttribute(html, 'link', 'type', 'application/rss+xml');

    const singletonTags = [
      ['title', titleMatches],
      ['description', descriptionTags],
      ['canonical', canonicalTags],
      ['og:url', ogUrlTags],
      ['og:description', ogDescriptionTags],
      ['og:image', ogImageTags],
      ['robots', robotsTags],
      ['RSS discovery', rssTags],
    ];

    for (const [label, tags] of singletonTags) {
      if (tags.length !== 1)
        fail(`${pageUrl}: ${label} 태그가 ${tags.length}개입니다.`);
    }

    const description = decodeHtml(
      attribute(descriptionTags[0] || '', 'content'),
    );
    const ogDescription = decodeHtml(
      attribute(ogDescriptionTags[0] || '', 'content'),
    );
    const canonical = attribute(canonicalTags[0] || '', 'href');
    const ogUrl = attribute(ogUrlTags[0] || '', 'content');
    const ogImage = attribute(ogImageTags[0] || '', 'content');
    const robots = attribute(robotsTags[0] || '', 'content');
    const rssUrl = attribute(rssTags[0] || '', 'href');
    const title = decodeHtml(titleMatches[0]?.[1] || '');

    if (title) {
      const existingTitleOwner = titleOwners.get(title);
      if (existingTitleOwner) {
        fail(`${pageUrl}: title이 ${existingTitleOwner}와 중복됩니다. (${title})`);
      } else {
        titleOwners.set(title, pageUrl);
      }
    }
    if (!description) fail(`${pageUrl}: description이 비어 있습니다.`);
    if (Array.from(description).length > DESCRIPTION_LIMIT) {
      fail(
        `${pageUrl}: description이 ${Array.from(description).length}자입니다.`,
      );
    }
    if (description !== ogDescription)
      fail(`${pageUrl}: description과 og:description이 다릅니다.`);
    if (canonical !== pageUrl)
      fail(`${pageUrl}: canonical 불일치 (${canonical})`);
    if (ogUrl !== canonical) fail(`${pageUrl}: og:url과 canonical이 다릅니다.`);
    if (!ogImage.startsWith(`${SITE_ORIGIN}/`))
      fail(`${pageUrl}: og:image가 절대 사이트 URL이 아닙니다.`);
    if (robots !== 'index, follow')
      fail(`${pageUrl}: robots 값이 index, follow가 아닙니다.`);
    if (rssUrl !== `${SITE_ORIGIN}/rss.xml`)
      fail(`${pageUrl}: RSS discovery URL이 잘못됐습니다.`);
    if (html.includes('No posts yet.'))
      fail(`${pageUrl}: 빈 영어 카테고리 페이지입니다.`);
    if (!html.includes('<div class="footer-inner" data-nosnippet')) {
      fail(`${pageUrl}: footer에 data-nosnippet이 없습니다.`);
    }

    if (pageUrl === `${SITE_ORIGIN}/`) {
      const largePngIcons = tagByAttribute(html, 'link', 'rel', 'icon').filter(
        (tag) => {
          const size = attribute(tag, 'sizes').match(/^(\d+)x(\d+)$/);
          return (
            attribute(tag, 'type') === 'image/png' &&
            size &&
            Number(size[1]) === Number(size[2]) &&
            Number(size[1]) >= 48
          );
        },
      );

      if (largePngIcons.length === 0) {
        fail(`${pageUrl}: 48px 이상의 정사각형 PNG favicon 선언이 없습니다.`);
      } else {
        const faviconHref = attribute(largePngIcons[0], 'href');
        const faviconFile = path.join(DIST_DIR, faviconHref.replace(/^\//, ''));
        const declaredSize = attribute(largePngIcons[0], 'sizes').match(
          /^(\d+)x(\d+)$/,
        );
        const dimensions = fs.existsSync(faviconFile)
          ? pngDimensions(faviconFile)
          : null;

        if (!dimensions) {
          fail(`${pageUrl}: 선언된 PNG favicon 형식이 잘못됐습니다.`);
        } else if (
          dimensions.width !== Number(declaredSize?.[1]) ||
          dimensions.height !== Number(declaredSize?.[2])
        ) {
          fail(`${pageUrl}: favicon 선언 크기와 실제 이미지 크기가 다릅니다.`);
        }
      }
    }

    const alternateTags = tagByAttribute(
      html,
      'link',
      'rel',
      'alternate',
    ).filter((tag) => attribute(tag, 'hreflang'));
    for (const alternateTag of alternateTags) {
      const alternateUrl = attribute(alternateTag, 'href');
      if (!sitemapSet.has(alternateUrl)) {
        fail(`${pageUrl}: 존재하지 않는 hreflang 대상 ${alternateUrl}`);
      }
    }

    const schemaSource = matches(
      html,
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
    )[0]?.[1];
    if (!schemaSource) {
      fail(`${pageUrl}: JSON-LD가 없습니다.`);
    } else {
      try {
        const schema = JSON.parse(schemaSource);
        const isArticle = html.includes(
          'property="og:type" content="article"',
        );
        let expectedType = 'WebPage';

        if (isArticle) expectedType = 'BlogPosting';
        else if (parsedUrl.pathname === '/') expectedType = 'WebSite';
        else if (
          parsedUrl.pathname === '/blog/' ||
          parsedUrl.pathname.startsWith('/category/') ||
          parsedUrl.pathname.startsWith('/en/category/')
        )
          expectedType = 'CollectionPage';
        else if (parsedUrl.pathname === '/about/') expectedType = 'AboutPage';

        if (schema['@type'] !== expectedType) {
          fail(`${pageUrl}: JSON-LD 타입이 ${expectedType}이 아닙니다.`);
        }
        if (schema.description !== description) {
          fail(`${pageUrl}: JSON-LD description과 meta description이 다릅니다.`);
        }
        if (expectedType === 'BlogPosting' && !schema.datePublished) {
          fail(`${pageUrl}: BlogPosting datePublished가 없습니다.`);
        }
        if (
          expectedType === 'WebSite' &&
          schema.alternateName !== 'blog.byfred.io'
        ) {
          fail(`${pageUrl}: WebSite alternateName이 없습니다.`);
        }
      } catch {
        fail(`${pageUrl}: JSON-LD를 파싱할 수 없습니다.`);
      }
    }
  }

  const robots = read(robotsPath);
  if (!/^User-agent: \*$/m.test(robots) || !/^Allow: \/$/m.test(robots)) {
    fail('robots.txt가 전체 검색로봇 수집을 명시적으로 허용하지 않습니다.');
  }
  if (!robots.includes(`Sitemap: ${SITE_ORIGIN}/sitemap-index.xml`)) {
    fail('robots.txt sitemap URL이 잘못됐습니다.');
  }

  const rss = read(rssPath);
  const rssDescriptions = matches(
    rss,
    /<description>([\s\S]*?)<\/description>/g,
  )
    .slice(1)
    .map((match) =>
      decodeHtml(match[1].replace(/<!\[CDATA\[|\]\]>/g, '').trim()),
    );
  if (rssDescriptions.length === 0)
    fail('RSS item description을 찾을 수 없습니다.');
  for (const description of rssDescriptions) {
    if (!description) fail('RSS item description이 비어 있습니다.');
    if (Array.from(description).length > DESCRIPTION_LIMIT) {
      fail(`RSS item description이 ${Array.from(description).length}자입니다.`);
    }
  }
}

if (errors.length > 0) {
  console.error(`SEO 검증 실패 (${errors.length}건)`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

const pageCount = matches(read(sitemapPath), /<loc>[^<]+<\/loc>/g).length;
console.log(
  `SEO 검증 통과: ${pageCount}개 페이지, description 최대 ${DESCRIPTION_LIMIT}자`,
);
