import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { listAlcanceEntries } from './alcance-registry.ts';
import {
  listAlcanceHubFamilySections,
  listAlcanceHubItems,
} from './alcance-hub-catalog.ts';
import {
  normalizeHubSearch,
  searchAlcanceHubItems,
} from './alcance-hub-search.ts';
import { ALCANCE_HUB_META } from './alcance-hub-meta.ts';
import { listPublishableProducts } from './product-landings/registry.ts';

describe('alcance-hub-catalog', () => {
  it('covers every leaf and publishable product with hub metadata', () => {
    for (const entry of listAlcanceEntries()) {
      assert.ok(ALCANCE_HUB_META[entry.slug], entry.slug);
    }
    for (const product of listPublishableProducts()) {
      assert.ok(ALCANCE_HUB_META[product.slug], product.slug);
    }
  });

  it('lists 28 leaf plus 30 live product questionnaires in production', () => {
    const items = listAlcanceHubItems({ includeDraftProducts: false });
    assert.equal(items.length, 58);
    assert.equal(items.filter((item) => item.kind === 'leaf').length, 28);
    assert.equal(items.filter((item) => item.kind === 'product').length, 30);
    assert.ok(items.every((item) => item.blurb.length > 0));
  });

  it('adds implemented product questionnaires in preview', () => {
    const items = listAlcanceHubItems({ includeDraftProducts: true });
    const slugs = items.map((item) => item.slug);
    assert.ok(slugs.includes('reformas-banos'));
    assert.ok(slugs.includes('cambio-banera-por-ducha'));
    assert.ok(slugs.includes('instalacion-mamparas'));
    assert.equal(items.filter((item) => item.kind === 'product').length, 30);
    assert.ok(slugs.includes('reparacion-humedades'));
    assert.ok(slugs.includes('adaptacion-viviendas-accesibilidad'));
  });

  it('groups preview items into work families, mixing leaf and product', () => {
    const items = listAlcanceHubItems({ includeDraftProducts: true });
    const bano = listAlcanceHubFamilySections(items).find((s) => s.id === 'bano');
    assert.ok(bano);
    const slugs = bano.items.map((item) => item.slug);
    assert.ok(slugs.includes('reformas-banos'));
    assert.ok(slugs.includes('cambio-banera-por-ducha'));
    assert.ok(slugs.includes('instalacion-mamparas'));
  });

  it('normalizes accents so gotele matches gotelé', () => {
    assert.equal(normalizeHubSearch('Gotelé'), 'gotele');
    assert.equal(normalizeHubSearch('bañera'), 'banera');
  });

  it('ranks bañera to the shower-change questionnaire', () => {
    const items = listAlcanceHubItems({ includeDraftProducts: true });
    const hits = searchAlcanceHubItems(items, 'bañera');
    assert.equal(hits[0]?.slug, 'cambio-banera-por-ducha');
  });

  it('finds IKEA / montaje and mampara by alias', () => {
    const items = listAlcanceHubItems({ includeDraftProducts: true });
    assert.equal(
      searchAlcanceHubItems(items, 'ikea')[0]?.slug,
      'montaje-muebles-cocinas',
    );
    assert.equal(
      searchAlcanceHubItems(items, 'mampara')[0]?.slug,
      'instalacion-mamparas',
    );
    assert.equal(
      searchAlcanceHubItems(items, 'gotele')[0]?.slug,
      'quitar-gotele-alisar-paredes',
    );
  });

  it('ranks a generic cocina query to the leaf kitchen questionnaire', () => {
    const items = listAlcanceHubItems({ includeDraftProducts: true });
    assert.equal(searchAlcanceHubItems(items, 'cocina')[0]?.slug, 'reformas-cocinas');
  });

  it('keeps both baño entero and zona ducha when searching baño', () => {
    const items = listAlcanceHubItems({ includeDraftProducts: true });
    const slugs = searchAlcanceHubItems(items, 'baño').map((item) => item.slug);
    assert.ok(slugs.includes('reformas-banos'));
    assert.ok(
      slugs.includes('cambio-banera-por-ducha') ||
        slugs.includes('adaptacion-viviendas-accesibilidad') ||
        slugs.includes('instalacion-mamparas'),
    );
    const banos = items.find((item) => item.slug === 'reformas-banos');
    const ducha = items.find((item) => item.slug === 'cambio-banera-por-ducha');
    assert.equal(banos?.kindLabel, 'Servicio');
    assert.equal(ducha?.kindLabel, 'Trabajo concreto');
    assert.notEqual(banos?.blurb, ducha?.blurb);
  });

  it('finds questionnaires by Catalan work aliases', () => {
    const items = listAlcanceHubItems({ includeDraftProducts: true });
    assert.equal(searchAlcanceHubItems(items, 'bany')[0]?.slug, 'reformas-banos');
    assert.equal(searchAlcanceHubItems(items, 'cuina')[0]?.slug, 'reformas-cocinas');
    assert.equal(
      searchAlcanceHubItems(items, 'banyera')[0]?.slug,
      'cambio-banera-por-ducha',
    );
  });

  it('tolerates one-letter typos in questionnaire search', () => {
    const items = listAlcanceHubItems({ includeDraftProducts: true });
    assert.equal(searchAlcanceHubItems(items, 'banyo')[0]?.slug, 'reformas-banos');
    assert.equal(searchAlcanceHubItems(items, 'cuinna')[0]?.slug, 'reformas-cocinas');
    assert.equal(
      searchAlcanceHubItems(items, 'fontanria')[0]?.slug,
      'fontaneria',
    );
  });
});
