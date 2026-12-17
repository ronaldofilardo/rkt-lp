import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import {
  buildDescription,
  cleanTitle,
  normalizeKnowledgeHtml,
  parseFrontmatter,
} from './content-meta';

export interface KnowledgeMeta {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly publishedAt: Date;
  readonly mtime: Date;
}

export interface KnowledgeDetail extends KnowledgeMeta {
  readonly html: string;
}

const KNOWLEDGE_DIR = path.join(process.cwd(), 'content', 'conhecimento');

function parseKnowledge(content: string, slug: string): { title: string; description: string } {
  const match = content.match(/^#{1,3}\s+(.+)$/m);
  const title = match ? cleanTitle(match[1]) : slug;
  return { title, description: buildDescription(content, title) };
}

function readKnowledgeFile(filePath: string, slug: string) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const stat = fs.statSync(filePath);
  const { body, publishedAt, updatedAt } = parseFrontmatter(raw);
  const { title, description } = parseKnowledge(body, slug);
  return {
    body,
    meta: {
      slug,
      title,
      description,
      publishedAt: publishedAt ?? stat.mtime,
      mtime: updatedAt ?? stat.mtime,
    } satisfies KnowledgeMeta,
  };
}

export function getAllKnowledgeDocs(): readonly KnowledgeMeta[] {
  if (!fs.existsSync(KNOWLEDGE_DIR)) return [];
  return fs
    .readdirSync(KNOWLEDGE_DIR)
    .filter((f) => f.endsWith('.md') && f !== 'README.md')
    .sort()
    .map((file) => {
      const slug = file.replace(/\.md$/, '');
      return readKnowledgeFile(path.join(KNOWLEDGE_DIR, file), slug).meta;
    });
}

export function getKnowledgeDocBySlug(slug: string): KnowledgeDetail | null {
  if (!/^[a-z0-9-]+$/i.test(slug)) return null;
  const filePath = path.join(KNOWLEDGE_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const { body, meta } = readKnowledgeFile(filePath, slug);
  const html = normalizeKnowledgeHtml(marked.parse(body, { async: false, gfm: true }) as string);
  return { ...meta, html };
}
