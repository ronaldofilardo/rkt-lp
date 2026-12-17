/** Utilitários de metadados para conteúdo em Markdown (artigos e base de conhecimento). */

const MAX_DESCRIPTION = 155;

function stripMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Corta em limite de palavra (nunca no meio dela) e acrescenta reticências quando necessário. */
export function truncateAtWord(text: string, max = MAX_DESCRIPTION): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  const base = lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut;
  return `${base.replace(/[\s,;:.\-–—]+$/, '')}…`;
}

/** Remove numeração ("1. ") e sufixo de marca ("— RKT") do título; o template do layout já acrescenta " | RKT". */
export function cleanTitle(raw: string): string {
  return stripMarkdown(raw)
    .replace(/^\d+\.\s+/, '')
    .replace(/\s*[—–-]\s*RKT(\s+Tennis)?$/i, '')
    .trim();
}

/** Remove linhas de título do bloco (o parágrafo pode vir colado ao "#### Título" sem linha em branco). */
function withoutHeadings(block: string): string {
  return block
    .split('\n')
    .filter((line) => !/^#{1,6}\s/.test(line))
    .join('\n')
    .trim();
}

function isProse(block: string): boolean {
  if (/^(>|\||[-*+]\s|\d+\.\s|```|-{3,}|={3,})/.test(block)) return false;
  return stripMarkdown(block).length >= 60;
}

/** Primeiro parágrafo de texto corrido (ignora títulos, tabelas, listas, citações, linhas "-----" e código). */
export function firstProseParagraph(content: string): string | null {
  const blocks = content.split(/\n\s*\n/).map(withoutHeadings);
  const block = blocks.find(isProse);
  return block ? stripMarkdown(block) : null;
}

/** Descrição: resposta direta (AEO) se existir; senão o primeiro parágrafo real; senão o título. */
export function buildDescription(content: string, fallback: string): string {
  const aeo = content.match(/>\s*\*\*Resposta Direta[^:]*:\*\*\s*([^\n]+)/i);
  const text = aeo ? stripMarkdown(aeo[1]) : (firstProseParagraph(content) ?? fallback);
  return truncateAtWord(text);
}

/** Remove o primeiro <h1> do HTML renderizado: a página já emite o H1 no cabeçalho (evita H1 duplicado). */
export function stripLeadingH1(html: string): string {
  return html.replace(/<h1[^>]*>[\s\S]*?<\/h1>\s*/, '');
}

const HEADING_LEVEL_MAP: Record<string, string> = {
  h3: 'h2',
  h4: 'h2',
  h5: 'h3',
  h6: 'h4',
};

/** Remove o título duplicado (<h3> inicial) e promove H4/H5/H6 para manter H1 -> H2 -> H3. */
export function normalizeKnowledgeHtml(html: string): string {
  const withoutLead = html.replace(/<h3[^>]*>[\s\S]*?<\/h3>\s*/, '');
  return withoutLead.replace(/<\/?(h[3-6])(?=[>\s])/gi, (match, tag: string) =>
    match.replace(tag, HEADING_LEVEL_MAP[tag.toLowerCase()] ?? tag),
  );
}

function parseIsoDate(value?: string): Date | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value.trim())) return undefined;
  return new Date(`${value.trim()}T12:00:00.000Z`);
}

export function parseFrontmatter(raw: string): {
  body: string;
  publishedAt?: Date;
  updatedAt?: Date;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n*/);
  if (!match) return { body: raw };
  const pub = match[1].match(/^publishedAt:\s*(.+)$/m)?.[1];
  const upd = match[1].match(/^updatedAt:\s*(.+)$/m)?.[1];
  return {
    body: raw.slice(match[0].length),
    publishedAt: parseIsoDate(pub),
    updatedAt: parseIsoDate(upd),
  };
}
