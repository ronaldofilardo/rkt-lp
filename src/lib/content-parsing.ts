/** Utilitários de parsing HTML e frontmatter para conteúdo em Markdown. */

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
