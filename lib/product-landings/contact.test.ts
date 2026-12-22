import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getProductById } from './registry.ts';
import { productContactFields, resolveContactLead } from './contact.ts';
import { inferProductIdFromPath } from './tracking.ts';

describe('product contact contract', () => {
  it('derives scalar service + relatedServices from registry', () => {
    const entry = getProductById('cambio-banera-por-ducha');
    assert.ok(entry);
    const fields = productContactFields(entry);
    assert.ok(fields);
    assert.equal(fields.productId, 'cambio-banera-por-ducha');
    assert.equal(fields.service, 'reformas-banos');
    assert.deepEqual(fields.relatedServices, [
      'reformas-banos',
      'fontaneria',
      'alicatado',
    ]);
  });

  it('omits service when the product has no primaryService', () => {
    const entry = getProductById('instalacion-parquet-laminado');
    assert.ok(entry);
    const fields = productContactFields(entry);
    assert.ok(fields);
    assert.equal(fields.service, undefined);
    assert.deepEqual(fields.relatedServices, ['carpinteria', 'albanileria']);
  });

  it('rejects array service, merge ids, and accepts live product leads', () => {
    assert.equal(
      resolveContactLead({ service: ['reformas-banos'] }).ok,
      false,
    );
    const live = resolveContactLead({ productId: 'cambio-banera-por-ducha' });
    assert.equal(live.ok, true);
    if (live.ok) {
      assert.equal(live.product?.productId, 'cambio-banera-por-ducha');
      assert.equal(live.service, 'reformas-banos');
    }
    assert.equal(
      resolveContactLead({ productId: 'reparacion-filtraciones' }).ok,
      false,
    );
  });

  it('keeps leaf leads unchanged when productId is absent', () => {
    const resolved = resolveContactLead({ service: 'reformas-cocinas' });
    assert.equal(resolved.ok, true);
    if (!resolved.ok) return;
    assert.equal(resolved.product, null);
    assert.equal(resolved.service, 'reformas-cocinas');
  });

  it('emits productId for live product paths', () => {
    assert.equal(
      inferProductIdFromPath('/cambio-banera-por-ducha'),
      'cambio-banera-por-ducha',
    );
    assert.equal(inferProductIdFromPath('/reformas-banos'), '');
  });
});
