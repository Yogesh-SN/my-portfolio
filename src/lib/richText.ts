export type InlineToken = { type: 'text' | 'em'; value: string };

const EMPHASIS = /\*([^*\n]+)\*/g;

/** Turn `*italic*` markers into safe inline tokens. No HTML is parsed. */
export function parseInline(text: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(EMPHASIS)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      tokens.push({ type: 'text', value: text.slice(lastIndex, index) });
    }
    tokens.push({ type: 'em', value: match[1] });
    lastIndex = index + match[0].length;
  }

  if (lastIndex < text.length) {
    tokens.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return tokens;
}

/** Plain-text version for search indexing, excerpts and attributes. */
export function stripInline(text: string): string {
  if (!text) return '';
  return text.replace(EMPHASIS, '$1');
}

// Used only for generated plain-text snippets (e.g. search excerpts) that are
// derived from stripped content. The terms come from each document's own
// *emphasis* markers, so newly added taxa are picked up automatically.
function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function italicizeTerms(text: string, terms: string[]): string {
  if (!text || !terms.length) return text;
  const ordered = [...new Set(terms.map((term) => term.trim()).filter(Boolean))].sort(
    (a, b) => b.length - a.length,
  );
  if (!ordered.length) return text;
  const pattern = new RegExp(
    `(?<![\\p{L}\\p{N}])(${ordered.map(escapeRegExp).join('|')})(?![\\p{L}\\p{N}])`,
    'gu',
  );
  return text.replace(pattern, '*$1*');
}
