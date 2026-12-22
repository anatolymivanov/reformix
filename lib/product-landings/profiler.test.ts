import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  inferProfilerPrior,
  listProfilerDestinations,
  profilerFocusOptions,
  profilerNeedsFocus,
  PROFILER_INTENTS,
} from './profiler.ts';

describe('home profiler', () => {
  it('asks for a concrete focus on every major intent', () => {
    assert.equal(profilerNeedsFocus('actuacion'), true);
    assert.equal(profilerNeedsFocus('problema'), true);
    assert.equal(profilerNeedsFocus('situacion'), true);
    assert.equal(profilerNeedsFocus('reforma'), true);
    assert.equal(profilerNeedsFocus('empresa'), true);
    assert.equal(profilerNeedsFocus('unsure'), false);
  });

  it('keeps intent labels distinct and free of lead-gen stamps', () => {
    const labels = PROFILER_INTENTS.map((o) => o.label);
    assert.equal(new Set(labels).size, labels.length);
    assert.ok(!PROFILER_INTENTS.some((o) => /sin compromiso/i.test(o.hint ?? '')));
    assert.ok(!labels.some((label) => /concreto|concreta/i.test(label)));
  });

  it('covers missing oficios and keeps admin only under empresa', () => {
    const actuacion = profilerFocusOptions('actuacion');
    for (const id of [
      'leaf:montaje-muebles-cocinas',
      'leaf:ventanas',
      'leaf:alicatado',
      'leaf:instalacion-papel-pintado',
      'leaf:calefaccion-climatizacion',
    ]) {
      assert.ok(
        actuacion.some((o) => o.id === id),
        `missing ${id}`,
      );
    }
    assert.ok(
      actuacion.every((o) => o.id !== 'otro' || !o.hint),
      'otro should stay short',
    );

    const situacion = profilerFocusOptions('situacion');
    assert.ok(!situacion.some((o) => o.id === 'situacion-admin'));
    assert.ok(situacion.some((o) => o.id === 'situacion-local'));

    const empresa = profilerFocusOptions('empresa');
    assert.ok(empresa.some((o) => o.id === 'situacion-admin'));
    assert.ok(!empresa.some((o) => o.id === 'situacion-local'));
  });

  it('does not paste intent.primary as default product hints', () => {
    const actuacion = profilerFocusOptions('actuacion');
    const banera = actuacion.find((o) => o.id === 'cambio-banera-por-ducha');
    if (banera) {
      assert.equal(banera.hint, 'Sin reformar el baño entero');
    }
    const parquet = actuacion.find(
      (o) => o.id === 'instalacion-parquet-laminado',
    );
    if (parquet) {
      assert.equal(parquet.hint, undefined);
    }
  });

  it('routes leaf focus straight to the leaf hub plus contact', () => {
    const rows = listProfilerDestinations({
      intentId: 'reforma',
      focusId: 'leaf:reformas-banos',
    });
    assert.equal(rows[0]?.href, '/reformas-banos');
    assert.ok(rows.some((d) => d.kind === 'contact'));
    assert.ok(!rows.some((d) => /alcance|sin compromiso|orientamos/i.test(d.blurb ?? '')));
  });

  it('keeps reforma/empresa fallbacks rich when focus is open', () => {
    const reforma = listProfilerDestinations({ intentId: 'reforma' });
    assert.ok(reforma.some((d) => d.href === '/reformas-integrales'));
    assert.ok(reforma.some((d) => d.href === '/reformas-cocinas'));

    const empresa = listProfilerDestinations({ intentId: 'empresa' });
    assert.ok(empresa.some((d) => d.href === '/servicios-para-empresas'));
    assert.ok(empresa.some((d) => d.href === '/reformas-oficinas'));
  });

  it('infers soft prior from leaf and product paths without forcing intent', () => {
    const fromLeaf = inferProfilerPrior(['/reformas-banos']);
    assert.equal(fromLeaf.intentId, 'reforma');
    assert.equal(fromLeaf.focusId, 'leaf:reformas-banos');

    const fromProduct = inferProfilerPrior([
      '/',
      '/cambio-banera-por-ducha',
    ]);
    assert.equal(fromProduct.intentId, 'actuacion');
    assert.ok(
      fromProduct.suggestedProductIds.includes('cambio-banera-por-ducha'),
    );

    const fromAdmin = inferProfilerPrior([
      '/servicios-para-administradores-fincas',
    ]);
    assert.equal(fromAdmin.intentId, 'empresa');

    const empty = inferProfilerPrior([]);
    assert.deepEqual(empty.suggestedProductIds, []);
    assert.equal(empty.intentId, undefined);
  });
});
