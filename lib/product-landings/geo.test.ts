import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { CITIES } from '../zonas/cities.ts';
import { featuredZonesForProduct, listFeaturedCitySlugs } from './geo-featured.ts';
import {
  canShowProductOnCityHub,
  FEATURED_CITY_HUB_LIMIT,
  isProductAvailableInCity,
  listFeaturedProductsForCity,
} from './geo.ts';
import { listLeafProductForks } from './leaf-forks.ts';
import {
  canRenderProductPage,
  getProductById,
  listMergedProducts,
  listPublishableProducts,
} from './registry.ts';

const CORE_FEATURED = [
  'cambio-banera-por-ducha',
  'quitar-gotele-alisar-paredes',
  'renovacion-cocina-sin-obra',
  'instalacion-parquet-laminado',
  'reparacion-humedades',
  'insonorizacion-viviendas',
  'puesta-a-punto-viviendas',
  'reformas-viviendas-para-vender',
] as const;

function withNodeEnv<T>(value: string, run: () => T): T {
  const previous = process.env.NODE_ENV;
  process.env.NODE_ENV = value;
  try {
    return run();
  } finally {
    process.env.NODE_ENV = previous;
  }
}

describe('product-landings geo + leaf forks', () => {
  it('keeps featured city slugs aligned with coverage cities', () => {
    assert.deepEqual(
      [...listFeaturedCitySlugs()].sort(),
      CITIES.map((city) => city.slug).sort(),
    );
  });

  it('fills featuredZones as a subset of available coverage, cap 10 per city', () => {
    const cities = new Set(CITIES.map((city) => city.slug));
    for (const entry of listPublishableProducts()) {
      assert.equal(entry.geography.availableZones, 'all', entry.productId);
      for (const city of entry.geography.featuredZones) {
        assert.equal(cities.has(city), true, `${entry.productId} → ${city}`);
      }
      assert.deepEqual(
        [...entry.geography.featuredZones],
        [...featuredZonesForProduct(entry.productId)],
        entry.productId,
      );
    }
    for (const entry of listMergedProducts()) {
      assert.deepEqual(entry.geography.featuredZones, [], entry.productId);
    }
    for (const city of CITIES) {
      const featured = listPublishableProducts().filter((entry) =>
        entry.geography.featuredZones.includes(city.slug),
      );
      assert.ok(
        featured.length <= FEATURED_CITY_HUB_LIMIT,
        `${city.slug} featured ${featured.length}`,
      );
      assert.equal(featured.length, FEATURED_CITY_HUB_LIMIT, city.slug);
      for (const productId of CORE_FEATURED) {
        assert.equal(
          featured.some((entry) => entry.productId === productId),
          true,
          `${city.slug} missing ${productId}`,
        );
      }
    }
  });

  it('accents piso vs house products without dumping the catalog', () => {
    const pisoAccent = getProductById('vivienda-fria-aislamiento');
    const houseAccent = getProductById('reformas-segunda-residencia');
    const obra = getProductById('obra-en-vivienda-habitada');
    const heredada = getProductById('reformas-vivienda-heredada');
    const admin = getProductById('servicios-para-administradores-fincas');
    assert.ok(pisoAccent && houseAccent && obra && heredada && admin);
    assert.equal(pisoAccent.geography.featuredZones.includes('barcelona'), true);
    assert.equal(
      pisoAccent.geography.featuredZones.includes('sant-cugat-del-valles'),
      false,
    );
    assert.equal(houseAccent.geography.featuredZones.includes('barcelona'), false);
    assert.equal(
      houseAccent.geography.featuredZones.includes('sant-cugat-del-valles'),
      true,
    );
    assert.equal(obra.geography.featuredZones.includes('barcelona'), true);
    assert.equal(
      heredada.geography.featuredZones.includes('sant-cugat-del-valles'),
      true,
    );
    assert.deepEqual(admin.geography.featuredZones, []);
  });

  it('shows city-hub featured products and leaf forks for live products', () => {
    const banera = getProductById('cambio-banera-por-ducha');
    assert.ok(banera);
    assert.equal(canRenderProductPage(banera), true);
    assert.equal(isProductAvailableInCity(banera, 'barcelona'), true);
    assert.equal(canShowProductOnCityHub(banera, 'barcelona'), true);
    assert.equal(listFeaturedProductsForCity('barcelona').length, FEATURED_CITY_HUB_LIMIT);
    assert.ok(listLeafProductForks('reformas-banos').length > 0);
    assert.ok(listLeafProductForks('pintura-interior').length > 0);
  });

  it('keeps featured hubs and forks in next dev', () => {
    withNodeEnv('development', () => {
      const barcelona = listFeaturedProductsForCity('barcelona');
      const santCugat = listFeaturedProductsForCity('sant-cugat-del-valles');
      assert.equal(barcelona.length, FEATURED_CITY_HUB_LIMIT);
      assert.equal(santCugat.length, FEATURED_CITY_HUB_LIMIT);
      assert.equal(
        barcelona.some((entry) => entry.productId === 'vivienda-fria-aislamiento'),
        true,
      );
      assert.equal(
        barcelona.some((entry) => entry.productId === 'obra-en-vivienda-habitada'),
        true,
      );
      assert.equal(
        barcelona.some((entry) => entry.productId === 'reformas-segunda-residencia'),
        false,
      );
      assert.equal(
        santCugat.some((entry) => entry.productId === 'reformas-segunda-residencia'),
        true,
      );
      assert.equal(
        santCugat.some((entry) => entry.productId === 'vivienda-fria-aislamiento'),
        false,
      );
      const banos = listLeafProductForks('reformas-banos');
      assert.deepEqual(
        banos.map((fork) => fork.productId),
        [
          'cambio-banera-por-ducha',
          'instalacion-mamparas',
          'adaptacion-viviendas-accesibilidad',
        ],
      );
      assert.deepEqual(
        listLeafProductForks('fontaneria').map((fork) => fork.productId),
        ['reparacion-danos-por-agua'],
      );
      assert.deepEqual(
        listLeafProductForks('carpinteria').map((fork) => fork.productId),
        [
          'instalacion-puertas-interiores',
          'instalacion-armarios-empotrados',
          'instalacion-parquet-laminado',
          'instalacion-suelo-vinilico',
          'acuchillado-barnizado-parquet',
        ],
      );
      assert.deepEqual(
        listLeafProductForks('rehabilitacion-casas').map((fork) => fork.productId),
        ['rehabilitacion-fachadas'],
      );
      assert.equal(listLeafProductForks('electricidad').length, 0);
    });
  });
});
