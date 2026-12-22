import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  NAV_FEATURED_BY_COLUMN,
  NAV_FEATURED_LIMIT,
} from './product-landings/nav-featured.ts';
import {
  flattenSectionLinks,
  listFooterSections,
  listHeaderSections,
} from './site-navigation.ts';

function withNodeEnv(value: string, run: () => void) {
  const previous = process.env.NODE_ENV;
  process.env.NODE_ENV = value;
  try {
    run();
  } finally {
    process.env.NODE_ENV = previous;
  }
}

describe('site navigation IA shell', () => {
  it('exposes short header labels and shows Soluciones for live products', () => {
    withNodeEnv('test', () => {
      const sections = listHeaderSections();
      assert.deepEqual(
        sections.map((section) => section.name),
        ['Reformas', 'Técnicos', 'Soluciones', 'Empresas'],
      );
      assert.equal(sections[0]?.href, '/reformas-integrales');
      assert.equal(sections[0]?.groups?.length, 2);
      assert.equal(sections[1]?.name, 'Técnicos');
      assert.equal(sections[1]?.href, '/servicios-tecnicos');
      assert.equal(sections[2]?.name, 'Soluciones');
      assert.equal(sections[2]?.href, '/soluciones');
      assert.equal(sections[3]?.href, '/servicios-para-empresas');
      assert.equal(sections[3]?.name, 'Empresas');
      assert.equal(
        sections[3]?.links.some((link) =>
          link.href.includes('administradores'),
        ),
        true,
      );
      assert.equal(
        sections[0]?.links.some(
          (link) => link.href === '/interiorismo-colaboracion',
        ),
        false,
      );
      assert.equal(
        sections[3]?.links.some(
          (link) =>
            link.href === '/interiorismo-colaboracion' &&
            link.name === 'Ejecución para estudios',
        ),
        true,
      );
    });
  });

  it('keeps long footer labels for técnicos and empresas', () => {
    withNodeEnv('test', () => {
      const header = listHeaderSections();
      const footer = listFooterSections();

      assert.deepEqual(
        footer.map((section) => section.name),
        [
          'Reformas integrales',
          'Reformas por estancia',
          'Servicios técnicos',
          'Trabajos específicos',
          'Problemas del hogar',
          'Reformas según situación',
          'Servicios para empresas',
        ],
      );
      assert.equal(footer[0]?.href, '/reformas-integrales');
      assert.equal(footer[1]?.href, '/reformas-por-estancia');
      assert.deepEqual(
        footer[0]?.links.map((link) => link.href),
        ['/reformas-integrales-pisos', '/rehabilitacion-casas'],
      );
      assert.deepEqual(
        footer[1]?.links.map((link) => link.href),
        [
          '/reformas-cocinas',
          '/reformas-banos',
          '/reformas-salones',
          '/reformas-habitaciones',
          '/reformas-terrazas-balcones',
          '/reformas-recibidores',
        ],
      );
      assert.equal(
        footer.some((section) => section.name === 'Reformas'),
        false,
      );
      assert.deepEqual(
        flattenSectionLinks(footer[0]!),
        [...(footer[0]?.links ?? [])],
      );
      assert.deepEqual(
        header.map((section) => section.name),
        ['Reformas', 'Técnicos', 'Soluciones', 'Empresas'],
      );
    });
  });

  it('shows Soluciones with live featured products in next dev', () => {
    withNodeEnv('development', () => {
      const sections = listHeaderSections();
      assert.deepEqual(
        sections.map((section) => section.name),
        ['Reformas', 'Técnicos', 'Soluciones', 'Empresas'],
      );
      const soluciones = sections.find((section) => section.id === 'soluciones');
      assert.ok(soluciones);
      assert.equal(soluciones.href, '/soluciones');
      assert.equal(soluciones.groups?.length, 3);

      for (const group of soluciones.groups ?? []) {
        assert.ok(group.href);
        assert.ok(group.links.length > 0);
        assert.ok(group.links.length <= NAV_FEATURED_LIMIT);
      }
      assert.equal(
        soluciones.groups?.find((g) => g.title === 'Trabajos específicos')?.href,
        '/actuaciones',
      );

      const byTitle = new Map(
        (soluciones.groups ?? []).map((group) => [group.title, group]),
      );
      assert.deepEqual(
        byTitle.get('Trabajos específicos')?.links.map((link) => link.href),
        NAV_FEATURED_BY_COLUMN.actuaciones.map((id) => `/${id}`),
      );
      assert.deepEqual(
        byTitle.get('Problemas del hogar')?.links.map((link) => link.href),
        NAV_FEATURED_BY_COLUMN.problemas.map((id) => `/${id}`),
      );
      assert.deepEqual(
        byTitle.get('Según tu situación')?.links.map((link) => link.href),
        NAV_FEATURED_BY_COLUMN.situaciones.map((id) => `/${id}`),
      );

      const footer = listFooterSections();
      assert.deepEqual(
        footer.map((section) => section.name),
        [
          'Reformas integrales',
          'Reformas por estancia',
          'Servicios técnicos',
          'Trabajos específicos',
          'Problemas del hogar',
          'Reformas según situación',
          'Servicios para empresas',
        ],
      );
      assert.equal(
        footer.some((section) => section.name === 'Soluciones'),
        false,
      );
      assert.deepEqual(
        footer.find((s) => s.id === 'actuaciones')?.links.map((l) => l.href),
        NAV_FEATURED_BY_COLUMN.actuaciones.map((id) => `/${id}`),
      );
      assert.deepEqual(
        footer.find((s) => s.id === 'problemas')?.links.map((l) => l.href),
        NAV_FEATURED_BY_COLUMN.problemas.map((id) => `/${id}`),
      );
      assert.deepEqual(
        footer.find((s) => s.id === 'situaciones')?.links.map((l) => l.href),
        NAV_FEATURED_BY_COLUMN.situaciones.map((id) => `/${id}`),
      );
      assert.equal(
        footer.find((s) => s.id === 'actuaciones')?.href,
        '/actuaciones',
      );
    });
  });
});
