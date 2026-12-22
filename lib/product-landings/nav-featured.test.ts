import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { listPublishableProducts } from './registry.ts';
import {
  isNavFeaturedProduct,
  NAV_FEATURED_BY_COLUMN,
  NAV_FEATURED_LIMIT,
} from './nav-featured.ts';
import { listNavFeaturedProductIds } from './hubs.ts';

describe('nav featured picks', () => {
  it('keeps ≤4 featured ids per column and only publishable products', () => {
    const publishable = new Set(
      listPublishableProducts().map((entry) => entry.productId),
    );
    for (const [column, ids] of Object.entries(NAV_FEATURED_BY_COLUMN)) {
      assert.ok(ids.length <= NAV_FEATURED_LIMIT, column);
      assert.equal(new Set(ids).size, ids.length, `${column} duplicates`);
      for (const id of ids) {
        assert.equal(publishable.has(id), true, id);
        assert.equal(isNavFeaturedProduct(id), true, id);
      }
    }
  });

  it('marks catalog navigation.featured from the nav list, not geo', () => {
    const byId = new Map(
      listPublishableProducts().map((entry) => [entry.productId, entry]),
    );
    for (const entry of listPublishableProducts()) {
      assert.equal(
        entry.navigation.featured,
        isNavFeaturedProduct(entry.productId),
        entry.productId,
      );
    }
    assert.equal(
      byId.get('servicios-para-administradores-fincas')?.navigation.featured,
      false,
    );
    assert.equal(
      byId.get('rehabilitacion-fachadas')?.navigation.featured,
      false,
    );
    assert.equal(
      byId.get('cambio-banera-por-ducha')?.navigation.featured,
      true,
    );
  });

  it('exposes the same picks via listNavFeaturedProductIds', () => {
    assert.deepEqual(listNavFeaturedProductIds(), {
      actuaciones: [...NAV_FEATURED_BY_COLUMN.actuaciones],
      problemas: [...NAV_FEATURED_BY_COLUMN.problemas],
      situaciones: [...NAV_FEATURED_BY_COLUMN.situaciones],
    });
  });
});
