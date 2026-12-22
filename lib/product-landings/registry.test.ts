import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { isLeafServiceSlug } from '../zonas/leaf-services.ts';
import { PRODUCT_LANDING_CATALOG } from './catalog.ts';
import { checkProductSlug } from './namespace.ts';
import {
  canPublishIntentHub,
  canRenderIntentHub,
  canRenderProductPage,
  canSetProductLive,
  getProductById,
  intentHubBreadcrumbs,
  isLiveProduct,
  listLiveProducts,
  listLiveSitemapPaths,
  listMergedProducts,
  listPublishableIntentHubs,
  listPublishableProducts,
  productBreadcrumbs,
} from './registry.ts';

describe('product-landings registry', () => {
  it('covers hubs #1–4 and products #5–41 once', () => {
    const numbers = PRODUCT_LANDING_CATALOG.map((e) => e.catalogNumber).sort(
      (a, b) => a - b,
    );
    assert.deepEqual(
      numbers,
      Array.from({ length: 41 }, (_, i) => i + 1),
    );
    const ids = PRODUCT_LANDING_CATALOG.map((e) => e.productId);
    const slugs = PRODUCT_LANDING_CATALOG.map((e) => e.slug);
    assert.equal(new Set(ids).size, ids.length);
    assert.equal(new Set(slugs).size, slugs.length);
  });

  it('keeps productId as tracking id and default scopeId', () => {
    for (const entry of PRODUCT_LANDING_CATALOG) {
      assert.equal(entry.tracking.productId, entry.productId);
      assert.equal(entry.scopeId, entry.productId);
    }
  });

  it('records catalog outcomes: 30 publishable, 7 merge, 30 live', () => {
    assert.equal(listPublishableProducts().length, 30);
    assert.equal(listMergedProducts().length, 7);
    assert.equal(listLiveProducts().length, 30);
    assert.equal(listLiveSitemapPaths().length, 34);
    assert.ok(listLiveSitemapPaths().includes('/soluciones'));
    assert.ok(listLiveSitemapPaths().includes('/cambio-banera-por-ducha'));
    assert.equal(getProductById('cambio-banera-por-ducha')?.validationOutcome, 'refine');
    assert.equal(getProductById('cambio-banera-por-ducha')?.status, 'live');
    for (const entry of listPublishableProducts()) {
      assert.equal(entry.status, 'live', entry.productId);
    }
    assert.deepEqual(getProductById('cambio-banera-por-ducha')?.proof.projectTags, [
      'cambio-banera-por-ducha',
    ]);
    for (const entry of listPublishableProducts()) {
      assert.equal(entry.geography.availableZones, 'all', entry.productId);
    }
    assert.equal(getProductById('quitar-gotele-alisar-paredes')?.validationOutcome, 'separate');
    assert.equal(
      getProductById('renovacion-terrazas-y-balcones')?.mergedInto,
      'reformas-terrazas-balcones',
    );
    assert.equal(
      getProductById('sustitucion-pavimentos-sin-demolicion')?.mergedInto,
      'hub:actuaciones#suelos',
    );
    assert.equal(
      getProductById('reparacion-filtraciones')?.mergedInto,
      'impermeabilizaciones',
    );
    assert.equal(
      getProductById('aislamiento-acustico-dormitorios')?.mergedInto,
      'insonorizacion-viviendas',
    );
    assert.equal(
      getProductById('reformas-antes-de-entrar')?.mergedInto,
      'reformas-integrales-pisos',
    );
    assert.equal(
      getProductById('instalacion-electrica-antigua')?.mergedInto,
      'electricidad',
    );
    assert.equal(
      getProductById('reparacion-grietas-paredes')?.mergedInto,
      'albanileria',
    );
    assert.equal(
      getProductById('vivienda-fria-aislamiento')?.validationOutcome,
      'refine',
    );
    assert.equal(
      getProductById('obra-en-vivienda-habitada')?.validationOutcome,
      'separate',
    );
    assert.equal(getProductById('vivienda-fria-aislamiento')?.status, 'live');
    assert.equal(getProductById('obra-en-vivienda-habitada')?.status, 'live');
    assert.equal(getProductById('reformas-vivienda-heredada')?.status, 'live');
    assert.equal(getProductById('reformas-segunda-residencia')?.status, 'live');
  });

  it('uses only real leaf slugs and derives delivery type', () => {
    for (const entry of PRODUCT_LANDING_CATALOG) {
      if (entry.type === 'hub') continue;
      const related = entry.delivery?.relatedServices ?? [];
      if (entry.status !== 'merge') {
        assert.ok(related.length > 0, entry.productId);
      }
      for (const slug of related) {
        assert.equal(isLeafServiceSlug(slug), true, `${entry.productId} → ${slug}`);
      }
      if (entry.delivery) {
        assert.equal(
          entry.delivery.type,
          related.length >= 2 ? 'multi-service' : 'single-service',
        );
        if (entry.delivery.primaryService) {
          assert.equal(isLeafServiceSlug(entry.delivery.primaryService), true);
          assert.ok(related.includes(entry.delivery.primaryService));
        }
      }
    }
  });

  it('points relatedProducts at other catalog ids, never merge ids', () => {
    const ids = new Set(PRODUCT_LANDING_CATALOG.map((e) => e.productId));
    const merged = new Set(listMergedProducts().map((e) => e.productId));
    for (const entry of PRODUCT_LANDING_CATALOG) {
      for (const related of entry.relations.relatedProducts) {
        assert.equal(ids.has(related), true, related);
        assert.equal(merged.has(related), false, related);
        assert.notEqual(related, entry.productId);
      }
    }
  });

  it('keeps explicit product forks on the related graph', () => {
    const related = (productId: string) =>
      getProductById(productId)?.relations.relatedProducts ?? [];
    assert.deepEqual(related('cambio-banera-por-ducha'), [
      'instalacion-mamparas',
      'adaptacion-viviendas-accesibilidad',
    ]);
    assert.equal(
      related('adaptacion-viviendas-accesibilidad').includes(
        'cambio-banera-por-ducha',
      ),
      true,
    );
    assert.deepEqual(related('instalacion-puertas-interiores'), [
      'instalacion-armarios-empotrados',
    ]);
    assert.deepEqual(related('instalacion-armarios-empotrados'), [
      'instalacion-puertas-interiores',
    ]);
    assert.equal(
      related('instalacion-suelo-vinilico').includes(
        'acuchillado-barnizado-parquet',
      ),
      true,
    );
    assert.deepEqual(related('insonorizacion-viviendas'), [
      'instalacion-falsos-techos',
      'vivienda-fria-aislamiento',
    ]);
    assert.equal(
      related('adaptacion-viviendas-accesibilidad').includes(
        'obra-en-vivienda-habitada',
      ),
      true,
    );
    assert.deepEqual(related('quitar-gotele-alisar-paredes'), []);
    assert.deepEqual(related('rehabilitacion-fachadas'), []);
    assert.deepEqual(related('servicios-para-administradores-fincas'), []);
    assert.deepEqual(related('adecuacion-locales-nuevos-inquilinos'), []);
  });

  it('keeps publishable products live with zones all, and forbids live on unconfigured', () => {
    for (const entry of PRODUCT_LANDING_CATALOG) {
      if (entry.status === 'live') {
        assert.equal(isLiveProduct(entry), true, entry.productId);
        assert.equal(entry.geography.availableZones, 'all', entry.productId);
        assert.equal(canSetProductLive(entry), true, entry.productId);
        continue;
      }
      assert.equal(isLiveProduct(entry), false, entry.productId);
      assert.equal(entry.geography.availableZones, 'unconfigured', entry.productId);
      assert.equal(canSetProductLive(entry), false, entry.productId);
    }
  });

  it('keeps product slugs free of leaf, hubs and reserved paths', () => {
    for (const entry of PRODUCT_LANDING_CATALOG) {
      if (entry.type === 'hub') {
        assert.equal(
          checkProductSlug(entry.slug, { ignoreProductId: entry.productId }),
          null,
        );
        continue;
      }
      assert.equal(
        checkProductSlug(entry.slug, { ignoreProductId: entry.productId }),
        null,
        entry.slug,
      );
    }
    assert.equal(checkProductSlug('reformas-banos')?.reason, 'leaf');
    assert.equal(checkProductSlug('soluciones')?.reason, 'intent-hub');
    assert.equal(checkProductSlug('zonas')?.reason, 'reserved');
    assert.equal(
      checkProductSlug('cambio-banera-por-ducha')?.reason,
      'product',
    );
  });

  it('builds canonical breadcrumbs for the prototype product', () => {
    const entry = getProductById('cambio-banera-por-ducha');
    assert.ok(entry);
    assert.deepEqual(productBreadcrumbs(entry, 'Cambio de bañera por ducha'), [
      { name: 'Inicio', href: '/' },
      { name: 'Soluciones', href: '/soluciones' },
      { name: 'Trabajos específicos', href: '/actuaciones' },
      { name: 'Cambio de bañera por ducha', href: '/cambio-banera-por-ducha' },
    ]);
  });

  it('renders live product pages outside next dev', () => {
    const entry = getProductById('cambio-banera-por-ducha');
    assert.ok(entry);
    assert.equal(canRenderProductPage(entry), true);
    assert.equal(isLiveProduct(entry), true);
  });

  it('publishes non-empty intent hubs', () => {
    assert.equal(canPublishIntentHub('soluciones'), true);
    assert.equal(canPublishIntentHub('actuaciones'), true);
    assert.equal(canPublishIntentHub('problemas'), true);
    assert.equal(canPublishIntentHub('situaciones'), true);
    assert.equal(listPublishableIntentHubs().length, 4);
    assert.deepEqual(intentHubBreadcrumbs('actuaciones'), [
      { name: 'Inicio', href: '/' },
      { name: 'Soluciones', href: '/soluciones' },
      { name: 'Trabajos específicos', href: '/actuaciones' },
    ]);
  });

  it('renders intent hubs in production and next dev', () => {
    const previous = process.env.NODE_ENV;
    process.env.NODE_ENV = 'test';
    try {
      assert.equal(canRenderIntentHub('soluciones'), true);
      assert.equal(canRenderIntentHub('actuaciones'), true);
    } finally {
      process.env.NODE_ENV = previous;
    }

    process.env.NODE_ENV = 'development';
    try {
      assert.equal(canRenderIntentHub('soluciones'), true);
      assert.equal(canRenderIntentHub('actuaciones'), true);
      assert.equal(canRenderIntentHub('problemas'), true);
      assert.equal(canRenderIntentHub('situaciones'), true);
      assert.equal(canPublishIntentHub('soluciones'), true);
      assert.equal(listPublishableIntentHubs().length, 4);
    } finally {
      process.env.NODE_ENV = previous;
    }
  });
});
