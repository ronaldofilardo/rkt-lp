/** Consolida múltiplos nós Schema.org em um único @graph sem @context duplicado. */
export function buildGraphSchema(nodes: readonly Record<string, unknown>[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes.map((node) =>
      Object.fromEntries(Object.entries(node).filter(([key]) => key !== '@context')),
    ),
  };
}

/** Serializa JSON-LD escapando "<" para impedir fechamento prematuro do <script>. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
