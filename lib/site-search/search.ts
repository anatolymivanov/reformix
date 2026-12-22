/**
 * Client-safe site search ranking.
 * Geo-service pages appear only when the query names a city.
 */

import { normalizeHubSearch } from '../alcance-hub-search';
import { haystackHasToken, tokensLooselyEqual } from '../search-fuzzy';
import {
  SITE_SEARCH_PAGE_LIMIT,
  type SiteSearchItem,
} from './types';

export { normalizeHubSearch as normalizeSiteSearch };

function haystack(item: SiteSearchItem): string {
  return normalizeHubSearch(
    [
      item.label,
      item.path.replace(/\//g, ' '),
      item.blurb,
      item.kindLabel,
      ...item.aliases,
    ].join(' '),
  );
}

function serviceHaystack(item: SiteSearchItem): string {
  return normalizeHubSearch(
    [item.label, item.serviceSlug?.replace(/-/g, ' ') ?? '', item.blurb, ...item.aliases].join(
      ' ',
    ),
  );
}

function tokenHits(hay: string, token: string): boolean {
  return haystackHasToken(hay, token);
}

function needleMatchesQuery(
  needle: string,
  query: string,
  queryTokens: readonly string[],
): boolean {
  if (query === needle || query.includes(needle)) return true;
  const needleTokens = needle.split(' ').filter((token) => token.length >= 2);
  if (needleTokens.length === 0) return false;
  return needleTokens.every((needleToken) =>
    queryTokens.some(
      (queryToken) =>
        queryToken === needleToken ||
        (needleToken.length >= 5 && queryToken.startsWith(needleToken)) ||
        (queryToken.length >= 6 && needleToken.startsWith(queryToken)) ||
        tokensLooselyEqual(queryToken, needleToken),
    ),
  );
}

function cityNeedles(item: SiteSearchItem): string[] {
  return [item.label, ...item.aliases]
    .map((value) => normalizeHubSearch(value))
    .filter((value) => value.length >= 4);
}

export function mentionedCitySlugs(
  items: readonly SiteSearchItem[],
  rawQuery: string,
): Set<string> {
  const query = normalizeHubSearch(rawQuery);
  const queryTokens = query.split(' ').filter((token) => token.length >= 2);
  const hits: { slug: string; length: number }[] = [];
  if (!query) return new Set();

  for (const item of items) {
    if (item.kind !== 'city' || !item.citySlug) continue;
    const matched = cityNeedles(item).filter((needle) =>
      needleMatchesQuery(needle, query, queryTokens),
    );
    if (matched.length === 0) continue;
    hits.push({
      slug: item.citySlug,
      length: Math.max(...matched.map((needle) => needle.length)),
    });
  }

  hits.sort((a, b) => b.length - a.length);
  const longest = hits[0]?.length ?? 0;
  return new Set(
    hits.filter((hit) => hit.length === longest).map((hit) => hit.slug),
  );
}

function cityTokens(
  items: readonly SiteSearchItem[],
  citySlugs: Set<string>,
  queryTokens: readonly string[],
): Set<string> {
  const tokens = new Set<string>();
  const needleWords = new Set<string>();
  for (const item of items) {
    if (item.kind !== 'city' || !item.citySlug || !citySlugs.has(item.citySlug)) {
      continue;
    }
    for (const needle of cityNeedles(item)) {
      for (const token of needle.split(' ')) {
        if (token.length >= 2) {
          tokens.add(token);
          needleWords.add(token);
        }
      }
    }
  }
  for (const queryToken of queryTokens) {
    if (
      [...needleWords].some(
        (needleWord) =>
          queryToken === needleWord ||
          (needleWord.length >= 5 && queryToken.startsWith(needleWord)) ||
          (queryToken.length >= 6 && needleWord.startsWith(queryToken)) ||
          tokensLooselyEqual(queryToken, needleWord),
      )
    ) {
      tokens.add(queryToken);
    }
  }
  return tokens;
}

const GENERIC_SERVICE_TOKENS = new Set([
  'reforma',
  'reformas',
  'reformes',
  'reformar',
]);

function scoreItem(
  item: SiteSearchItem,
  query: string,
  tokens: string[],
  citySlugs: Set<string>,
  serviceTokens: string[],
): number {
  const label = normalizeHubSearch(item.label);
  let score = 0;
  if (label === query) score += 220;
  else if (tokensLooselyEqual(query, label)) score += 180;
  if (label.startsWith(query)) score += 90;
  if (label.includes(query)) score += 45;

  let aliasScore = 0;
  for (const alias of item.aliases) {
    const normalized = normalizeHubSearch(alias);
    if (normalized === query) aliasScore = Math.max(aliasScore, 80);
    else if (tokensLooselyEqual(query, normalized)) {
      aliasScore = Math.max(aliasScore, 70);
    } else if (
      normalized.length >= 4 &&
      (normalized.includes(query) || query.includes(normalized))
    ) {
      aliasScore = Math.max(aliasScore, 40);
    }
  }
  score += aliasScore;
  if (normalizeHubSearch(item.blurb).includes(query)) score += 8;
  score += tokens.length;

  if (item.kind === 'product') score += 28;
  if (item.kind === 'leaf') score += 22;
  if (item.kind === 'proyecto' && !query.includes('proyecto')) score -= 36;
  if (item.kind === 'city' && item.citySlug && citySlugs.has(item.citySlug)) {
    score += serviceTokens.length === 0 ? 70 : 8;
  }
  if (item.kind === 'geo' && item.citySlug && citySlugs.has(item.citySlug)) {
    score += 95;
  }
  if (item.kind === 'proyecto' && item.citySlug && citySlugs.has(item.citySlug)) {
    score += 18;
  }
  if (item.kind === 'hub' || item.kind === 'page') score += 2;
  return score;
}

function itemMatches(
  item: SiteSearchItem,
  tokens: string[],
  serviceTokens: string[],
  citySlugs: Set<string>,
): boolean {
  if (item.kind === 'geo') {
    if (!item.citySlug || !citySlugs.has(item.citySlug)) return false;
    if (serviceTokens.length === 0) return false;
    const hay = serviceHaystack(item);
    return serviceTokens.every((token) => tokenHits(hay, token));
  }

  if (item.kind === 'city') {
    return Boolean(item.citySlug && citySlugs.has(item.citySlug));
  }

  if (
    item.kind === 'proyecto' &&
    citySlugs.size > 0 &&
    (!item.citySlug || !citySlugs.has(item.citySlug))
  ) {
    return false;
  }

  const hay = haystack(item);
  const matchTokens =
    citySlugs.size > 0 && serviceTokens.length > 0 ? serviceTokens : tokens;
  if (matchTokens.length === 0) return false;
  return matchTokens.every((token) => tokenHits(hay, token));
}

export function searchSiteItems(
  items: readonly SiteSearchItem[],
  rawQuery: string,
  limit = SITE_SEARCH_PAGE_LIMIT,
): SiteSearchItem[] {
  const query = normalizeHubSearch(rawQuery);
  if (!query) return [];

  const tokens = query.split(' ').filter((token) => token.length >= 2);
  if (tokens.length === 0) return [];

  const citySlugs = mentionedCitySlugs(items, rawQuery);
  const skip = cityTokens(items, citySlugs, tokens);
  const serviceTokens = tokens.filter(
    (token) =>
      !skip.has(token) &&
      !(citySlugs.size > 0 && GENERIC_SERVICE_TOKENS.has(token)),
  );

  return items
    .filter((item) => itemMatches(item, tokens, serviceTokens, citySlugs))
    .map((item) => ({
      item,
      score: scoreItem(item, query, tokens, citySlugs, serviceTokens),
    }))
    .sort(
      (a, b) =>
        b.score - a.score || a.item.label.localeCompare(b.item.label, 'es'),
    )
    .slice(0, limit)
    .map(({ item }) => item);
}

export function listSiteSearchSuggestions(
  items: readonly SiteSearchItem[],
  paths: readonly string[],
): SiteSearchItem[] {
  const byPath = new Map(items.map((item) => [item.path, item]));
  return paths.flatMap((path) => {
    const item = byPath.get(path);
    return item ? [item] : [];
  });
}
