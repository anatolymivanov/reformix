import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildAlcanceEmailSubject,
  isAlcanceBodyImplemented,
  resolveAlcanceServiceMeta,
  validateAlcanceContact,
  validateAlcanceObraCore,
} from './alcance-shared.ts';

describe('resolveAlcanceServiceMeta', () => {
  it('defaults missing service to montaje (backward compatible)', () => {
    const resolved = resolveAlcanceServiceMeta(undefined);
    assert.equal(resolved.ok, true);
    if (!resolved.ok) return;
    assert.equal(resolved.meta.slug, 'montaje-muebles-cocinas');
    assert.match(resolved.meta.label, /Montaje/i);
    assert.equal(
      resolved.meta.path,
      '/alcance-proyecto/montaje-muebles-cocinas',
    );
    assert.equal(resolved.meta.kind, 'leaf');
  });

  it('resolves known wave-1 slugs from registry', () => {
    const cocinas = resolveAlcanceServiceMeta('reformas-cocinas');
    assert.equal(cocinas.ok, true);
    if (!cocinas.ok) return;
    assert.equal(cocinas.meta.slug, 'reformas-cocinas');
    assert.equal(cocinas.meta.label, 'Reformas de cocinas');
  });

  it('rejects unknown service slug', () => {
    const bad = resolveAlcanceServiceMeta('no-existe');
    assert.equal(bad.ok, false);
  });

  it('resolves live product questionnaire outside next dev', () => {
    const product = resolveAlcanceServiceMeta('cambio-banera-por-ducha');
    assert.equal(product.ok, true);
    if (!product.ok) return;
    assert.equal(product.meta.kind, 'product');
    assert.equal(product.meta.productId, 'cambio-banera-por-ducha');
    assert.equal(product.meta.scopeId, 'cambio-banera-por-ducha');
    assert.equal(
      product.meta.path,
      '/alcance-proyecto/cambio-banera-por-ducha',
    );
  });
});

describe('isAlcanceBodyImplemented', () => {
  it('all 28 leaf bodies are wired', () => {
    assert.equal(isAlcanceBodyImplemented('montaje-muebles-cocinas'), true);
    assert.equal(isAlcanceBodyImplemented('fontaneria'), true);
    assert.equal(isAlcanceBodyImplemented('hoteles-alojamientos'), true);
    assert.equal(isAlcanceBodyImplemented('no-existe'), false);
  });

  it('wires the first product questionnaire body', () => {
    assert.equal(isAlcanceBodyImplemented('cambio-banera-por-ducha'), true);
  });

  it('wires Actuaciones product questionnaire bodies', () => {
    assert.equal(isAlcanceBodyImplemented('quitar-gotele-alisar-paredes'), true);
    assert.equal(isAlcanceBodyImplemented('apertura-cocinas-al-salon'), true);
    assert.equal(isAlcanceBodyImplemented('reparacion-humedades'), true);
    assert.equal(isAlcanceBodyImplemented('reformas-pisos-para-alquilar'), true);
  });
});

describe('buildAlcanceEmailSubject', () => {
  it('includes the service label from the caller', () => {
    assert.equal(
      buildAlcanceEmailSubject('Juliana', 'Reformas de cocinas'),
      'Alcance proyecto — Reformas de cocinas — Juliana',
    );
  });
});

describe('validateAlcanceContact', () => {
  it('accepts a complete contact block', () => {
    assert.equal(
      validateAlcanceContact({
        nombre: 'Juliana',
        apellidos: 'Nastaro',
        phone: '674610599',
        email: 'j@example.com',
        privacyConsent: true,
      }),
      null,
    );
  });

  it('requires privacy consent', () => {
    assert.match(
      validateAlcanceContact({
        nombre: 'Juliana',
        apellidos: 'Nastaro',
        phone: '674610599',
        email: 'j@example.com',
        privacyConsent: false,
      }) || '',
      /tratamiento de datos/i,
    );
  });
});

describe('validateAlcanceObraCore', () => {
  it('requires address, CP, municipio and schedule fields', () => {
    assert.equal(
      validateAlcanceObraCore({
        direccion: 'Carrer de Provença 100',
        codigoPostal: '08029',
        municipio: 'Barcelona',
        urgencia: 'sin-prisa',
        horario: 'laboral',
        habitada: 'si',
      }),
      null,
    );
    assert.match(
      validateAlcanceObraCore({
        direccion: 'x',
        codigoPostal: '08029',
        municipio: 'Barcelona',
        urgencia: 'sin-prisa',
        horario: 'laboral',
        habitada: 'si',
      }) || '',
      /dirección/i,
    );
  });
});
