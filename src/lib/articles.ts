import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { buildDescription, parseFrontmatter, stripLeadingH1 } from './content-meta';

export interface ArticleMeta {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly readingTimeMinutes: number;
  readonly publishedAt: Date;
  readonly mtime: Date;
}

export interface ArticleDetail extends ArticleMeta {
  readonly html: string;
}

const ARTICLES_DIR = path.join(process.cwd(), 'content', 'artigos');

function parseTitleAndDesc(content: string, slug: string): { title: string; description: string } {
  const titleMatch = content.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1].replace(/[*_`]/g, '').trim() : slug;
  return { title, description: buildDescription(content, title) };
}

function readArticleFile(filePath: string, slug: string) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const stat = fs.statSync(filePath);
  const { body, publishedAt, updatedAt } = parseFrontmatter(raw);
  const words = body.split(/\s+/).filter(Boolean).length;
  const { title, description } = parseTitleAndDesc(body, slug);
  return {
    body,
    meta: {
      slug,
      title,
      description,
      readingTimeMinutes: Math.max(1, Math.round(words / 200)),
      publishedAt: publishedAt ?? stat.mtime,
      mtime: updatedAt ?? stat.mtime,
    } satisfies ArticleMeta,
  };
}

export function getAllArticles(): readonly ArticleMeta[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((file) => {
      const slug = file.replace(/\.md$/, '');
      return readArticleFile(path.join(ARTICLES_DIR, file), slug).meta;
    });
}

export function getArticleBySlug(slug: string): ArticleDetail | null {
  if (!/^[a-z0-9-]+$/i.test(slug)) return null;
  const filePath = path.join(ARTICLES_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const { body, meta } = readArticleFile(filePath, slug);
  const html = stripLeadingH1(marked.parse(body, { async: false, gfm: true }) as string);
  return { ...meta, html };
}
