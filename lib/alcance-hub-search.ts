/**
 * Client-safe hub search and family grouping.
 * No registry imports — the catalog list is built on the server.
 */

import {
  ALCANCE_HUB_FAMILY_LABELS,
  ALCANCE_HUB_FAMILY_ORDER,
  type AlcanceHubFamilyId,
} from './alcance-hub-meta';
import { haystackHasToken, tokensLooselyEqual } from './search-fuzzy';

export type AlcanceHubKind = 'leaf' | 'product';

export type AlcanceHubItem = {
  slug: string;
  label: string;
  path: string;
  kind: AlcanceHubKind;
  kindLabel: string;
  family: AlcanceHubFamilyId;
  familyLabel: string;
  blurb: string;
  aliases: readonly string[];
};

export type AlcanceHubFamilySection = {
  id: AlcanceHubFamilyId;
  title: string;
  items: readonly AlcanceHubItem[];
};

export function normalizeHubSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function listAlcanceHubFamilySections(
  items: readonly AlcanceHubItem[],
): AlcanceHubFamilySection[] {
  return ALCANCE_HUB_FAMILY_ORDER.map((id) => ({
    id,
    title: ALCANCE_HUB_FAMILY_LABELS[id],
    items: items.filter((item) => item.family === id),
  })).filter((section) => section.items.length > 0);
}

function haystack(item: AlcanceHubItem): string {
  return normalizeHubSearch(
    [
      item.label,
      item.slug.replace(/-/g, ' '),
      item.blurb,
      item.familyLabel,
      item.kindLabel,
      ...item.aliases,
    ].join(' '),
  );
}

function tokenHits(hay: string, token: string): boolean {
  return haystackHasToken(hay, token);
}

function scoreItem(
  item: AlcanceHubItem,
  query: string,
  tokens: string[],
): number {
  const label = normalizeHubSearch(item.label);
  const slug = normalizeHubSearch(item.slug.replace(/-/g, ' '));
  let score = 0;
  if (label === query) score += 200;
  else if (tokensLooselyEqual(query, label)) score += 160;
  if (label.startsWith(query)) score += 80;
  if (label.includes(query)) score += 40;
  if (slug.includes(query)) score += 30;
  let aliasScore = 0;
  for (const alias of item.aliases) {
    const normalized = normalizeHubSearch(alias);
    if (normalized === query) aliasScore = Math.max(aliasScore, 70);
    else if (tokensLooselyEqual(query, normalized)) {
      aliasScore = Math.max(aliasScore, 60);
    } else if (
      normalized.length >= 4 &&
      (normalized.includes(query) || query.includes(normalized))
    ) {
      aliasScore = Math.max(aliasScore, 35);
    }
  }
  score += aliasScore;
  if (normalizeHubSearch(item.blurb).includes(query)) score += 8;
  score += tokens.length;
  return score;
}

export function searchAlcanceHubItems(
  items: readonly AlcanceHubItem[],
  rawQuery: string,
  family?: AlcanceHubFamilyId | null,
): AlcanceHubItem[] {
  const scoped = family
    ? items.filter((item) => item.family === family)
    : [...items];
  const query = normalizeHubSearch(rawQuery);
  if (!query) return scoped;

  const tokens = query.split(' ').filter((token) => token.length >= 2);
  if (tokens.length === 0) return scoped;

  return scoped
    .map((item) => ({ item, hay: haystack(item) }))
    .filter(({ hay }) => tokens.every((token) => tokenHits(hay, token)))
    .map(({ item }) => ({ item, score: scoreItem(item, query, tokens) }))
    .sort(
      (a, b) =>
        b.score - a.score || a.item.label.localeCompare(b.item.label, 'es'),
    )
    .map(({ item }) => item);
}
