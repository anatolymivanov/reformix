import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  HUB_MIN_SECTION_SIZE,
  hubSections,
  SITUACIONES_HUB_SECTIONS,
} from './hubs.ts';

function withNodeEnv<T>(value: string, run: () => T): T {
  const previous = process.env.NODE_ENV;
  process.env.NODE_ENV = value;
  try {
    return run();
  } finally {
    process.env.NODE_ENV = previous;
  }
}

describe('intent hub sections', () => {
  it('keeps min section size at 2', () => {
    assert.equal(HUB_MIN_SECTION_SIZE, 2);
  });

  it('does not render singleton Baño or Acústica on situaciones/problemas', () => {
    withNodeEnv('development', () => {
      const situaciones = hubSections('situaciones');
      assert.ok(!situaciones.some((section) => section.title === 'Baño'));
      for (const section of situaciones) {
        if (section.id === 'otros') continue;
        assert.ok(
          section.products.length >= HUB_MIN_SECTION_SIZE,
          `${section.id} has ${section.products.length}`,
        );
      }

      const problemas = hubSections('problemas');
      assert.ok(!problemas.some((section) => section.title === 'Acústica'));
      for (const section of problemas) {
        if (section.id === 'otros') continue;
        assert.ok(
          section.products.length >= HUB_MIN_SECTION_SIZE,
          `${section.id} has ${section.products.length}`,
        );
      }
    });
  });

  it('groups situaciones by life-moment map, not actuacion primaryGroup', () => {
    withNodeEnv('development', () => {
      const sections = hubSections('situaciones');
      const entrar = sections.find((section) => section.id === 'entrar-vivir');
      assert.ok(entrar);
      assert.ok(
        entrar.products.some((p) => p.productId === 'puesta-a-punto-viviendas'),
      );
      assert.ok(
        entrar.products.some(
          (p) => p.productId === 'adaptacion-viviendas-accesibilidad',
        ),
      );

      const expectedIds = new Set(
        SITUACIONES_HUB_SECTIONS.flatMap((def) => [
          ...def.productIds,
          ...(def.leafCards?.map((card) => card.productId) ?? []),
        ]),
      );
      for (const section of sections) {
        if (section.id === 'otros') continue;
        for (const card of section.products) {
          assert.ok(expectedIds.has(card.productId), card.productId);
        }
      }
    });
  });

  it('keeps agua, confort and leaf Merge sections on problemas', () => {
    withNodeEnv('development', () => {
      const sections = hubSections('problemas');
      assert.ok(sections.length >= 4, `expected ≥4 sections, got ${sections.length}`);
      const agua = sections.find((section) => section.id === 'agua');
      const confort = sections.find((section) => section.id === 'confort');
      const instalaciones = sections.find(
        (section) => section.id === 'instalaciones',
      );
      const envolvente = sections.find((section) => section.id === 'envolvente');
      assert.ok(agua);
      assert.ok(agua.note);
      assert.ok(agua.products.length >= HUB_MIN_SECTION_SIZE);
      assert.ok(confort);
      assert.ok(confort.note);
      assert.ok(confort.products.length >= HUB_MIN_SECTION_SIZE);
      assert.ok(
        confort.products.some((p) => p.productId === 'insonorizacion-viviendas'),
      );
      assert.ok(
        confort.products.some((p) => p.productId === 'vivienda-fria-aislamiento'),
      );
      assert.ok(instalaciones);
      assert.ok(instalaciones.note);
      assert.ok(
        instalaciones.products.some((p) => p.productId === 'leaf:electricidad'),
      );
      assert.ok(envolvente);
      assert.ok(envolvente.note);
      assert.ok(
        envolvente.products.some(
          (p) => p.productId === 'leaf:impermeabilizaciones',
        ),
      );
    });
  });

  it('gives every actuaciones section an intro note and terrazas leaf', () => {
    withNodeEnv('development', () => {
      const sections = hubSections('actuaciones');
      assert.ok(sections.length >= 4);
      for (const section of sections) {
        assert.ok(section.note, `${section.id} missing note`);
      }
      const otros = sections.find((section) => section.id === 'otros');
      assert.ok(otros);
      assert.ok(
        otros.products.some(
          (p) => p.productId === 'leaf:reformas-terrazas-balcones',
        ),
      );
    });
  });

  it('gives situaciones section intros, SEO titles and leaf for antes de entrar', () => {
    withNodeEnv('development', () => {
      const sections = hubSections('situaciones');
      for (const section of sections) {
        assert.ok(section.note, `${section.id} missing note`);
      }
      const entrar = sections.find((section) => section.id === 'entrar-vivir');
      assert.ok(entrar);
      assert.equal(entrar.title, 'Entrar a vivir');
      assert.ok(
        entrar.products.some(
          (p) => p.productId === 'leaf:reformas-integrales-pisos',
        ),
      );
      assert.ok(
        sections.some((section) => section.title === 'Alquilar o entregar'),
      );
      assert.ok(
        sections.some((section) => section.title === 'Vender o heredar'),
      );
      assert.ok(
        sections.some((section) => section.title === 'Encargos profesionales'),
      );
    });
  });
});
