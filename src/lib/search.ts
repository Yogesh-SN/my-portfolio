import { italicizeTerms, stripInline } from './richText';

export type SearchTarget =
  | { type: 'project'; id: string }
  | { type: 'course'; id: string }
  | { type: 'reaction'; id: string }
  | { type: 'anchor'; id: string };

export type SearchKind = 'project' | 'coursework' | 'reaction' | 'note' | 'profile' | 'contact';

export interface SearchDoc {
  id: string;
  kind: SearchKind;
  kindLabel: string;
  title: string;
  /** Original title with inline *emphasis* markup, for display. */
  titleMarkup?: string;
  meta: string;
  summary: string;
  body: string[];
  tags?: string[];
  keywords?: string[];
  /** Italic phrases used in this document's source copy, for excerpts. */
  emphasis?: string[];
  /** Optional ranking nudge for a featured entry. */
  boost?: number;
  target: SearchTarget;
}

export interface SearchResult {
  doc: SearchDoc;
  score: number;
  excerpt: string;
}

export interface HighlightPart {
  text: string;
  highlight: boolean;
}

const STOP_WORDS = new Set([
  'a', 'about', 'an', 'and', 'are', 'as', 'at', 'be', 'been', 'being', 'by', 'did', 'do', 'does',
  'for', 'from', 'had', 'has', 'have', 'he', 'her', 'his', 'how', 'i', 'in', 'into', 'is', 'it',
  'its', 'me', 'my', 'of', 'on', 'or', 'our', 'she', 'that', 'the', 'their', 'them', 'they',
  'this', 'to', 'was', 'we', 'were', 'what', 'when', 'where', 'which', 'who', 'with', 'you',
]);

function normalized(value: string): string {
  return stripInline(value)
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/'s\b/g, '');
}

function rawTokens(value: string): string[] {
  return normalized(value).match(/[\p{L}\p{N}]+/gu) ?? [];
}

function stem(token: string): string {
  if (token.length > 4 && token.endsWith('ies')) return `${token.slice(0, -3)}y`;
  if (token.length > 3 && token.endsWith('s') && !token.endsWith('ss')) return token.slice(0, -1);
  return token;
}

function indexTokens(value: string): string[] {
  return rawTokens(value).map(stem);
}

/** Query tokens: normalised, lightly stemmed, stop-words removed, de-duplicated. */
export function tokenizeQuery(query: string): string[] {
  const unique = new Set<string>();
  for (const word of rawTokens(query)) {
    if (STOP_WORDS.has(word)) continue;
    unique.add(stem(word));
  }
  return [...unique];
}

interface IndexedDoc {
  doc: SearchDoc;
  order: number;
  titleTokens: string[];
  titleSet: Set<string>;
  keywordTokens: string[];
  keywordSet: Set<string>;
  metaTokens: string[];
  metaSet: Set<string>;
  contentTokens: string[];
  contentSet: Set<string>;
}

const indexCache = new WeakMap<SearchDoc[], IndexedDoc[]>();

function indexDocs(docs: SearchDoc[]): IndexedDoc[] {
  const cached = indexCache.get(docs);
  if (cached) return cached;

  const indexed = docs.map((doc, order) => {
    const titleTokens = indexTokens(doc.title);
    const keywordTokens = indexTokens([...(doc.tags ?? []), ...(doc.keywords ?? [])].join(' '));
    const metaTokens = indexTokens(doc.meta);
    const contentTokens = indexTokens([doc.summary, ...doc.body].join(' '));
    return {
      doc,
      order,
      titleTokens,
      titleSet: new Set(titleTokens),
      keywordTokens,
      keywordSet: new Set(keywordTokens),
      metaTokens,
      metaSet: new Set(metaTokens),
      contentTokens,
      contentSet: new Set(contentTokens),
    };
  });

  indexCache.set(docs, indexed);
  return indexed;
}

function matchScore(queryToken: string, set: Set<string>, tokens: string[], exact: number, prefix: number): number {
  if (set.has(queryToken)) return exact;
  // A single-letter query token (e.g. "E" in "E. coli") must match a complete token.
  if (queryToken.length < 2) return 0;
  for (const token of tokens) {
    if (token.startsWith(queryToken)) return prefix;
  }
  return 0;
}

function hasPhrase(tokens: string[], phrase: string[]): boolean {
  if (phrase.length < 2 || phrase.length > tokens.length) return false;
  for (let start = 0; start <= tokens.length - phrase.length; start += 1) {
    let matched = true;
    for (let offset = 0; offset < phrase.length; offset += 1) {
      if (tokens[start + offset] !== phrase[offset]) {
        matched = false;
        break;
      }
    }
    if (matched) return true;
  }
  return false;
}

function scoreDoc(doc: IndexedDoc, queryTokens: string[]): number {
  let score = 0;
  let allInTitle = queryTokens.length > 0;

  for (const token of queryTokens) {
    const title = matchScore(token, doc.titleSet, doc.titleTokens, 14, 8);
    const keyword = matchScore(token, doc.keywordSet, doc.keywordTokens, 7, 4);
    const meta = matchScore(token, doc.metaSet, doc.metaTokens, 4, 2);
    const content = matchScore(token, doc.contentSet, doc.contentTokens, 3, 1.5);

    if (title + keyword + meta + content === 0) return 0;
    if (title === 0) allInTitle = false;
    score += title + keyword + meta + content;
  }

  if (allInTitle) score += 8;
  if (hasPhrase(doc.titleTokens, queryTokens)) score += 18;
  if (hasPhrase(doc.keywordTokens, queryTokens)) score += 8;
  if (hasPhrase(doc.contentTokens, queryTokens)) score += 4;
  if (hasPhrase(doc.metaTokens, queryTokens)) score += 3;
  return score + (doc.doc.boost ?? 0);
}

function tokenMatchesQuery(token: string, queryTokens: string[]): boolean {
  return queryTokens.some((queryToken) => token === queryToken || (queryToken.length > 1 && token.startsWith(queryToken)));
}

function scoreUnit(unit: string, queryTokens: string[]): number {
  const words = indexTokens(unit);
  let matched = 0;
  for (const queryToken of queryTokens) {
    if (words.some((word) => tokenMatchesQuery(word, [queryToken]))) matched += 1;
  }
  return matched;
}

function splitSentences(block: string): string[] {
  // Protect initials and common abbreviations (E. coli, S. aureus, P. haloplanktis,
  // et al., e.g.) so excerpts do not start or end mid-name.
  const guarded = block
    .replace(/\b([A-Za-z])\./g, '$1\u2024')
    .replace(/\b(et al|vs|etc|Fig|No|Dr|Mr|Mrs|Ms|Prof|St)\./gi, '$1\u2024');

  return guarded
    .split(/(?<=[.!?])\s+/u)
    .map((sentence) => sentence.replace(/\u2024/g, '.').trim())
    .filter((sentence) => sentence.length > 0);
}

function candidateUnits(doc: SearchDoc): string[] {
  const units: string[] = [];
  for (const block of [doc.summary, ...doc.body]) {
    const clean = stripInline(block ?? '').replace(/\s+/g, ' ').trim();
    if (!clean) continue;
    units.push(...splitSentences(clean));
  }
  return units;
}

function truncateAround(unit: string, queryTokens: string[]): string {
  const maxLength = 190;
  if (unit.length <= maxLength) return unit;

  let firstMatch = 0;
  for (const match of unit.matchAll(/[\p{L}\p{N}]+/gu)) {
    const words = indexTokens(match[0]);
    if (words.some((word) => tokenMatchesQuery(word, queryTokens))) {
      firstMatch = match.index ?? 0;
      break;
    }
  }

  let start = firstMatch > 70 ? firstMatch - 70 : 0;
  let end = Math.min(unit.length, start + maxLength);

  if (start > 0) {
    const nextSpace = unit.indexOf(' ', start);
    if (nextSpace !== -1 && nextSpace < firstMatch) start = nextSpace + 1;
  }
  if (end < unit.length) {
    const lastSpace = unit.lastIndexOf(' ', end);
    if (lastSpace > start) end = lastSpace;
  }

  return `${start > 0 ? '…' : ''}${unit.slice(start, end).trim()}${end < unit.length ? '…' : ''}`;
}

function buildExcerpt(doc: SearchDoc, queryTokens: string[]): string {
  const units = candidateUnits(doc);
  if (!units.length) return '';

  let best = units[0];
  let bestScore = 0;
  for (const unit of units) {
    const score = scoreUnit(unit, queryTokens);
    if (score > bestScore) {
      best = unit;
      bestScore = score;
    }
  }
  return italicizeTerms(truncateAround(best, queryTokens), doc.emphasis ?? []);
}

export function searchDocuments(docs: SearchDoc[], query: string, limit = 8): SearchResult[] {
  const queryTokens = tokenizeQuery(query);
  if (!queryTokens.length || limit <= 0) return [];

  const matches: { item: IndexedDoc; score: number }[] = [];
  for (const item of indexDocs(docs)) {
    const score = scoreDoc(item, queryTokens);
    if (score > 0) matches.push({ item, score });
  }

  matches.sort((a, b) => b.score - a.score || a.item.order - b.item.order);
  return matches.slice(0, limit).map(({ item, score }) => ({
    doc: item.doc,
    score,
    excerpt: buildExcerpt(item.doc, queryTokens),
  }));
}

/** Split visible text into word and non-word parts, marking query matches. */
export function highlightParts(text: string, queryTokens: string[]): HighlightPart[] {
  if (!text) return [];
  if (!queryTokens.length) return [{ text, highlight: false }];

  return text
    .split(/([\p{L}\p{N}]+)/u)
    .filter((part) => part.length > 0)
    .map((part) => {
      if (!/^[\p{L}\p{N}]+$/u.test(part)) return { text: part, highlight: false };
      const words = indexTokens(part);
      return { text: part, highlight: words.some((word) => tokenMatchesQuery(word, queryTokens)) };
    });
}
