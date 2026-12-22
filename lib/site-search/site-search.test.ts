import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ALCANCE_HUB_META } from '../alcance-hub-meta.ts';
import { listSiteSearchItems } from './catalog.ts';
import { searchSiteItems } from './search.ts';
import { WORK_SEARCH_ALIASES } from './work-aliases.ts';

describe('site-search catalog', () => {
  it('indexes live products and keeps alcance pages out of search', () => {
    const items = listSiteSearchItems({ includeDraftProducts: false });
    assert.equal(items.filter((item) => item.kind === 'product').length, 30);
    assert.ok(items.some((item) => item.path === '/cambio-banera-por-ducha'));
    assert.ok(items.some((item) => item.path === '/reformas-banos'));
    assert.ok(items.some((item) => item.path === '/zonas/sabadell'));
    assert.ok(items.some((item) => item.path === '/zonas/sabadell/reformas-banos'));
    assert.equal(
      items.some((item) => item.path.startsWith('/alcance-proyecto')),
      false,
    );
  });

  it('adds preview products in development-style indexes', () => {
    const items = listSiteSearchItems({ includeDraftProducts: true });
    assert.ok(items.some((item) => item.path === '/cambio-banera-por-ducha'));
    assert.ok(items.some((item) => item.path === '/quitar-gotele-alisar-paredes'));
    assert.equal(items.filter((item) => item.kind === 'product').length, 30);
  });

  it('covers every hub work with bilingual search aliases', () => {
    for (const slug of Object.keys(ALCANCE_HUB_META)) {
      assert.ok(WORK_SEARCH_ALIASES[slug]?.length, slug);
    }
  });
});

describe('site-search ranking', () => {
  it('ranks preview aliases to the specific work', () => {
    const items = listSiteSearchItems({ includeDraftProducts: true });
    assert.equal(
      searchSiteItems(items, 'gotele')[0]?.path,
      '/quitar-gotele-alisar-paredes',
    );
    assert.equal(
      searchSiteItems(items, 'bañera')[0]?.path,
      '/cambio-banera-por-ducha',
    );
    assert.equal(
      searchSiteItems(items, 'ikea')[0]?.path,
      '/montaje-muebles-cocinas',
    );
  });

  it('ranks live product aliases to the product page', () => {
    const items = listSiteSearchItems({ includeDraftProducts: false });
    assert.equal(
      searchSiteItems(items, 'gotele')[0]?.path,
      '/quitar-gotele-alisar-paredes',
    );
    assert.equal(
      searchSiteItems(items, 'bañera')[0]?.path,
      '/cambio-banera-por-ducha',
    );
    assert.equal(
      searchSiteItems(items, 'humedad')[0]?.path,
      '/reparacion-humedades',
    );
    assert.equal(
      searchSiteItems(items, 'humitat')[0]?.path,
      '/reparacion-humedades',
    );
  });

  it('hides geo-service pages unless the query names a city', () => {
    const items = listSiteSearchItems({ includeDraftProducts: true });
    const bathHits = searchSiteItems(items, 'baño');
    assert.ok(bathHits.some((item) => item.path === '/reformas-banos'));
    assert.equal(
      bathHits.some((item) => item.kind === 'geo'),
      false,
    );

    const localHits = searchSiteItems(items, 'baño sabadell');
    assert.equal(localHits[0]?.path, '/zonas/sabadell/reformas-banos');
  });

  it('ranks a city-only query to the city hub', () => {
    const items = listSiteSearchItems({ includeDraftProducts: false });
    assert.equal(searchSiteItems(items, 'sabadell')[0]?.path, '/zonas/sabadell');
    assert.equal(
      searchSiteItems(items, 'sabadell').some((item) => item.kind === 'geo'),
      false,
    );
  });

  it('resolves short city names and keeps local results', () => {
    const items = listSiteSearchItems({ includeDraftProducts: true });
    assert.equal(
      searchSiteItems(items, 'hospitalet')[0]?.path,
      '/zonas/hospitalet-de-llobregat',
    );
    assert.equal(
      searchSiteItems(items, 'sant cugat')[0]?.path,
      '/zonas/sant-cugat-del-valles',
    );
    assert.equal(
      searchSiteItems(items, 'baño hospitalet')[0]?.path,
      '/reformas-banos',
    );
    assert.equal(
      searchSiteItems(items, 'pladur sant cugat').some(
        (item) => item.path === '/pladur',
      ),
      true,
    );

    const kitchenHits = searchSiteItems(items, 'cocina terrassa');
    assert.equal(kitchenHits[0]?.path, '/zonas/terrassa/reformas-cocinas');
    assert.equal(
      kitchenHits
        .filter((item) => item.kind === 'proyecto')
        .every((item) => item.citySlug === 'terrassa'),
      true,
    );
  });

  it('maps everyday queries to the right page', () => {
    const items = listSiteSearchItems({ includeDraftProducts: false });
    assert.equal(searchSiteItems(items, 'wc')[0]?.path, '/reformas-banos');
    assert.equal(
      searchSiteItems(items, 'aire acondicionado')[0]?.path,
      '/calefaccion-climatizacion',
    );
    assert.equal(searchSiteItems(items, 'precio')[0]?.path, '/contacto');
    assert.equal(searchSiteItems(items, 'cuanto cuesta')[0]?.path, '/contacto');
  });

  it('resolves Spanish city names that differ from Catalan', () => {
    const items = listSiteSearchItems({ includeDraftProducts: false });
    assert.equal(searchSiteItems(items, 'tarrasa')[0]?.path, '/zonas/terrassa');
    assert.equal(
      searchSiteItems(items, 'san cugat')[0]?.path,
      '/zonas/sant-cugat-del-valles',
    );
    assert.equal(
      searchSiteItems(items, 'villanueva')[0]?.path,
      '/zonas/vilanova-i-la-geltru',
    );
    assert.equal(
      searchSiteItems(items, 'sardanola')[0]?.path,
      '/zonas/cerdanyola-del-valles',
    );
    assert.equal(
      searchSiteItems(items, 'san adrian')[0]?.path,
      '/zonas/sant-adria-de-besos',
    );
  });

  it('maps Catalan work queries and keeps Terrassa as the city', () => {
    const preview = listSiteSearchItems({ includeDraftProducts: true });
    const live = listSiteSearchItems({ includeDraftProducts: false });

    assert.equal(searchSiteItems(preview, 'bany')[0]?.path, '/reformas-banos');
    assert.equal(searchSiteItems(preview, 'cuina')[0]?.path, '/reformas-cocinas');
    assert.equal(searchSiteItems(preview, 'lampisteria')[0]?.path, '/fontaneria');
    assert.equal(searchSiteItems(preview, 'finestres')[0]?.path, '/ventanas');
    assert.equal(
      searchSiteItems(preview, 'pressupost')[0]?.path,
      '/contacto',
    );
    assert.equal(
      searchSiteItems(preview, 'terrasses')[0]?.path,
      '/reformas-terrazas-balcones',
    );
    assert.equal(searchSiteItems(preview, 'terrassa')[0]?.path, '/zonas/terrassa');
    assert.equal(
      searchSiteItems(preview, 'banyera')[0]?.path,
      '/cambio-banera-por-ducha',
    );
    assert.equal(
      searchSiteItems(live, 'banyera')[0]?.path,
      '/cambio-banera-por-ducha',
    );

    const localHits = searchSiteItems(preview, 'bany sabadell');
    assert.equal(localHits[0]?.path, '/zonas/sabadell/reformas-banos');

    const kitchenHits = searchSiteItems(preview, 'cuina tarrasa');
    assert.equal(kitchenHits[0]?.path, '/zonas/terrassa/reformas-cocinas');
    assert.equal(
      kitchenHits
        .filter((item) => item.kind === 'proyecto')
        .every((item) => item.citySlug === 'terrassa'),
      true,
    );

    assert.equal(
      searchSiteItems(preview, 'reformes sabadell')[0]?.path,
      '/zonas/sabadell',
    );
  });

  it('tolerates one-letter typos in cities and works', () => {
    const items = listSiteSearchItems({ includeDraftProducts: true });
    assert.equal(searchSiteItems(items, 'tarrassa')[0]?.path, '/zonas/terrassa');
    assert.equal(
      searchSiteItems(items, 'hospitallet')[0]?.path,
      '/zonas/hospitalet-de-llobregat',
    );
    assert.equal(
      searchSiteItems(items, 'cornela')[0]?.path,
      '/zonas/cornella-de-llobregat',
    );
    assert.equal(searchSiteItems(items, 'fontanria')[0]?.path, '/fontaneria');
    assert.equal(searchSiteItems(items, 'pladurr')[0]?.path, '/pladur');
    assert.equal(searchSiteItems(items, 'banyo')[0]?.path, '/reformas-banos');
    assert.equal(searchSiteItems(items, 'cuinna')[0]?.path, '/reformas-cocinas');
    assert.equal(
      searchSiteItems(items, 'gotelle')[0]?.path,
      '/quitar-gotele-alisar-paredes',
    );
    assert.equal(
      searchSiteItems(items, 'cocina terrasa')[0]?.path,
      '/zonas/terrassa/reformas-cocinas',
    );
    assert.equal(searchSiteItems(items, 'terraza')[0]?.path, '/reformas-terrazas-balcones');
    assert.equal(searchSiteItems(items, 'terrassa')[0]?.path, '/zonas/terrassa');
  });
});
