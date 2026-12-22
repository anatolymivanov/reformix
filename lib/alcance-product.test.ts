import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  dispatchAlcanceBody,
  isAlcanceBodySlugImplemented,
} from './alcance-body-dispatch.ts';
import {
  APERTURA_CONFIG,
  DESPERFECTOS_CONFIG,
  HUMEDADES_CONFIG,
  INSONORIZACION_CONFIG,
  MAMPARAS_CONFIG,
  PARQUET_CONFIG,
  QUITAR_GOTELE_CONFIG,
  VINILO_CONFIG,
  emptyProductAlcancePayload,
  getProductAlcanceConfig,
  isProductFieldVisible,
  listProductAlcanceSlugs,
  productFieldOptions,
  sanitizeProductAlcancePayload,
  toggleProductMultiValue,
  validateProductAlcancePayload,
  type AlcanceProductConfig,
  type AlcanceProductPayload,
} from './alcance-product/index.ts';
import {
  isAlcanceBodyImplemented,
  resolveAlcanceServiceMeta,
} from './alcance-shared.ts';
import { listAlcanceEntries } from './alcance-registry.ts';

const CONTACT = {
  direccion: 'Carrer de Provença 100',
  codigoPostal: '08029',
  municipio: 'Barcelona',
  urgencia: 'sin-prisa' as const,
  horario: 'laboral' as const,
  habitada: 'si' as const,
  nombre: 'Juliana',
  apellidos: 'Nastaro García',
  phone: '674610599',
  email: 'j@example.com',
  privacyConsent: true,
};

function fillRequired(
  config: AlcanceProductConfig,
  overrides: Partial<AlcanceProductPayload> = {},
): AlcanceProductPayload {
  const data = {
    ...emptyProductAlcancePayload(config),
    ...CONTACT,
    ...overrides,
  };
  for (const field of config.fields) {
    if (overrides[field.id] !== undefined) continue;
    if (!field.required) continue;
    if (field.kind === 'multi') {
      data[field.id] = [field.options?.[0]?.value ?? 'libre'];
    } else if (field.kind === 'text') {
      data[field.id] = '12';
    } else {
      data[field.id] = field.options?.[0]?.value ?? '';
    }
  }
  return data;
}

describe('product alcance configs', () => {
  it('registers the 29 product questionnaires and keeps #5 dedicated', () => {
    const slugs = listProductAlcanceSlugs();
    assert.equal(slugs.length, 29);
    assert.equal(new Set(slugs).size, 29);
    assert.ok(!slugs.includes('cambio-banera-por-ducha'));
    assert.ok(slugs.includes('reparacion-humedades'));
    assert.ok(slugs.includes('reparacion-desperfectos-fin-alquiler'));
    assert.ok(slugs.includes('vivienda-fria-aislamiento'));
    assert.ok(slugs.includes('obra-en-vivienda-habitada'));
    assert.ok(slugs.includes('reformas-vivienda-heredada'));
    assert.ok(slugs.includes('reformas-segunda-residencia'));
    assert.equal(getProductAlcanceConfig('cambio-banera-por-ducha'), null);
    assert.equal(listAlcanceEntries().length, 28);
  });

  it('wires implemented bodies for hub and dispatch', () => {
    for (const slug of listProductAlcanceSlugs()) {
      assert.equal(isAlcanceBodyImplemented(slug), true);
      assert.equal(isAlcanceBodySlugImplemented(slug), true);
    }
    assert.equal(isAlcanceBodyImplemented('cambio-banera-por-ducha'), true);
    assert.equal(isAlcanceBodyImplemented('reparacion-humedades'), true);
    assert.equal(isAlcanceBodyImplemented('adecuacion-locales-nuevos-inquilinos'), true);
  });

  it('accepts a sanitized required payload for every product questionnaire', () => {
    for (const slug of listProductAlcanceSlugs()) {
      const config = getProductAlcanceConfig(slug);
      assert.ok(config, slug);
      const data = sanitizeProductAlcancePayload(config, fillRequired(config));
      assert.equal(validateProductAlcancePayload(config, data), null, slug);
    }
  });

  it('sanitizes partial patches that include undefined fields', () => {
    const config = getProductAlcanceConfig('reparacion-humedades');
    assert.ok(config);
    const filled = fillRequired(config);
    const data = sanitizeProductAlcancePayload(config, {
      ...filled,
      notas: undefined,
    });
    assert.equal(data.municipio, filled.municipio);
    assert.equal(validateProductAlcancePayload(config, data), null);
  });

  it('accepts a complete humedades payload', () => {
    assert.equal(
      validateProductAlcancePayload(
        HUMEDADES_CONFIG,
        fillRequired(HUMEDADES_CONFIG, {
          frontera: 'clasificar-origen',
          aguaAhora: 'ya-no-entra',
          donde: ['techo', 'pared'],
          sospecha: 'fuga-o-bano',
          vuelve: 'es-la-primera-vez',
          estancias: 'una-estancia',
          origenFinca: 'parece-de-este-piso',
          medidaModo: 'fotos',
        }),
      ),
      null,
    );
  });

  it('hides insonorizacion window questions unless the noise can come from the street', () => {
    const ventanas = INSONORIZACION_CONFIG.fields.find((item) => item.id === 'ventanas');
    const obra = INSONORIZACION_CONFIG.fields.find((item) => item.id === 'obraVentanas');
    assert.ok(ventanas);
    assert.ok(obra);
    const medianera = fillRequired(INSONORIZACION_CONFIG, {
      frontera: 'bajar-ruido-vivienda',
      camino: 'medianera-vecinos',
      estancias: 'dormitorio',
      espacio: 'se-pueden-perder-cm',
      medidaModo: 'fotos',
    });
    const calle = fillRequired(INSONORIZACION_CONFIG, {
      frontera: 'bajar-ruido-vivienda',
      camino: 'calle',
      estancias: 'dormitorio',
      ventanas: 'si-ventana-o-cajon',
      espacio: 'se-pueden-perder-cm',
      obraVentanas: 'solo-pared-o-techo',
      medidaModo: 'fotos',
    });
    const cleanedMedianera = sanitizeProductAlcancePayload(
      INSONORIZACION_CONFIG,
      medianera,
    );
    assert.equal(isProductFieldVisible(ventanas, cleanedMedianera), false);
    assert.equal(isProductFieldVisible(obra, cleanedMedianera), false);
    assert.equal(isProductFieldVisible(ventanas, calle), true);
    assert.equal(isProductFieldVisible(obra, calle), true);
    assert.equal(
      validateProductAlcancePayload(INSONORIZACION_CONFIG, cleanedMedianera),
      null,
    );
    assert.equal(validateProductAlcancePayload(INSONORIZACION_CONFIG, calle), null);
  });

  it('shows paint zones only when the handover list includes marked paint', () => {
    const field = DESPERFECTOS_CONFIG.fields.find((item) => item.id === 'pinturaZonas');
    const humedad = DESPERFECTOS_CONFIG.fields.find((item) => item.id === 'humedad');
    const fecha = DESPERFECTOS_CONFIG.fields.find((item) => item.id === 'fechaLlaves');
    assert.ok(field);
    assert.ok(humedad);
    assert.ok(fecha);
    const noPaint = fillRequired(DESPERFECTOS_CONFIG, {
      frontera: 'lista-corta-entrega',
      quien: 'inquilino',
      lista: ['agujeros-y-golpes'],
      humedad: 'sin-senales',
      fecha: 'no-lo-se',
      acceso: 'se-puede-entrar',
      medidaModo: 'fotos',
    });
    const paintOnly = sanitizeProductAlcancePayload(
      DESPERFECTOS_CONFIG,
      fillRequired(DESPERFECTOS_CONFIG, {
        frontera: 'lista-corta-entrega',
        quien: 'propietario',
        lista: ['pintura-marcada'],
        pinturaZonas: 'solo-zonas-marcadas',
        fecha: 'fecha-cerrada',
        fechaLlaves: '28 de febrero',
        acceso: 'se-puede-entrar',
        medidaModo: 'fotos',
      }),
    );
    const withPaint = fillRequired(DESPERFECTOS_CONFIG, {
      frontera: 'lista-corta-entrega',
      quien: 'propietario',
      lista: ['pintura-marcada', 'agujeros-y-golpes'],
      pinturaZonas: 'solo-zonas-marcadas',
      humedad: 'sin-senales',
      fecha: 'fecha-cerrada',
      fechaLlaves: '28 de febrero',
      acceso: 'se-puede-entrar',
      medidaModo: 'fotos',
    });
    assert.equal(isProductFieldVisible(field, noPaint), false);
    assert.equal(isProductFieldVisible(humedad, noPaint), true);
    assert.equal(isProductFieldVisible(field, withPaint), true);
    assert.equal(isProductFieldVisible(humedad, paintOnly), false);
    assert.equal(isProductFieldVisible(field, paintOnly), true);
    assert.equal(isProductFieldVisible(fecha, noPaint), false);
    assert.equal(isProductFieldVisible(fecha, withPaint), true);
    assert.equal(validateProductAlcancePayload(DESPERFECTOS_CONFIG, noPaint), null);
    assert.equal(validateProductAlcancePayload(DESPERFECTOS_CONFIG, paintOnly), null);
    assert.equal(validateProductAlcancePayload(DESPERFECTOS_CONFIG, withPaint), null);
  });
});

describe('validateProductAlcancePayload', () => {
  it('accepts a complete gotelé payload', () => {
    assert.equal(
      validateProductAlcancePayload(
        QUITAR_GOTELE_CONFIG,
        fillRequired(QUITAR_GOTELE_CONFIG, {
          frontera: 'quitar-gotele-y-alisar',
          puntoPartida: 'gotele-firme',
          superficie: 'una-estancia',
          techos: 'no-tocar',
          pinturaParedes: 'no-solo-alisar',
          humedad: 'sin-senales',
          medidaModo: 'fotos',
        }),
      ),
      null,
    );
  });

  it('requires m² when medidaModo is m2-aprox', () => {
    assert.match(
      validateProductAlcancePayload(
        QUITAR_GOTELE_CONFIG,
        fillRequired(QUITAR_GOTELE_CONFIG, {
          frontera: 'quitar-gotele-y-alisar',
          puntoPartida: 'gotele-firme',
          superficie: 'una-estancia',
          techos: 'no-tocar',
          pinturaParedes: 'no-solo-alisar',
          humedad: 'sin-senales',
          medidaModo: 'm2-aprox',
          medidaValor: '',
        }),
      ) || '',
      /metros cuadrados/i,
    );
  });

  it('hides pinturaQuien unless pintura entra', () => {
    const field = QUITAR_GOTELE_CONFIG.fields.find((item) => item.id === 'pinturaQuien');
    assert.ok(field);
    const hidden = fillRequired(QUITAR_GOTELE_CONFIG, {
      pinturaParedes: 'no-solo-alisar',
    });
    const visible = fillRequired(QUITAR_GOTELE_CONFIG, {
      pinturaParedes: 'si-en-este-alcance',
    });
    assert.equal(isProductFieldVisible(field, hidden), false);
    assert.equal(isProductFieldVisible(field, visible), true);
  });

  it('hides de-banera when the plato is already installed', () => {
    const field = MAMPARAS_CONFIG.fields.find((item) => item.id === 'tipoMampara');
    assert.ok(field);
    const data = fillRequired(MAMPARAS_CONFIG, {
      puntoPartida: 'plato-instalado',
      tipoMampara: 'de-banera',
    });
    assert.ok(
      !productFieldOptions(field, data).some((opt) => opt.value === 'de-banera'),
    );
    assert.match(
      validateProductAlcancePayload(MAMPARAS_CONFIG, data) || '',
      /no válida|mampara/i,
    );
    const cleaned = sanitizeProductAlcancePayload(MAMPARAS_CONFIG, data);
    assert.equal(cleaned.tipoMampara, '');
  });

  it('hides this-product questions after a handoff frontera', () => {
    const field = PARQUET_CONFIG.fields.find((item) => item.id === 'tipoSuelo');
    assert.ok(field);
    const handoff = fillRequired(PARQUET_CONFIG, { frontera: 'vinilo' });
    const stay = fillRequired(PARQUET_CONFIG, { frontera: 'parquet-o-laminado' });
    assert.equal(isProductFieldVisible(field, handoff), false);
    assert.equal(isProductFieldVisible(field, stay), true);
    const cleaned = sanitizeProductAlcancePayload(PARQUET_CONFIG, handoff);
    assert.equal(cleaned.tipoSuelo, '');
    assert.equal(
      validateProductAlcancePayload(PARQUET_CONFIG, {
        ...emptyProductAlcancePayload(PARQUET_CONFIG),
        ...CONTACT,
        frontera: 'vinilo',
      }),
      null,
    );
  });

  it('keeps contenidoMuro exclusive values exclusive', () => {
    const field = APERTURA_CONFIG.fields.find((item) => item.id === 'contenidoMuro');
    assert.ok(field);
    assert.deepEqual(
      toggleProductMultiValue(field, ['muebles-o-alicatado'], 'libre'),
      ['libre'],
    );
    const mixed = fillRequired(APERTURA_CONFIG, {
      frontera: 'abrir-el-hueco',
      muro: 'parece-tabique',
      contenidoMuro: ['libre', 'enchufes-o-instalaciones'],
      medidaModo: 'fotos',
      remates: 'solo-cerrar-el-hueco',
      cocinaNueva: 'no-solo-el-hueco',
      usoCocina: 'se-puede-parar',
      comunidad: 'si-avisar',
    });
    assert.match(
      validateProductAlcancePayload(APERTURA_CONFIG, mixed) || '',
      /exclusiva/i,
    );
  });
});

describe('product alcance pendiente + dispatch', () => {
  it('flags parquet handoff, wet zone and missing photos', () => {
    const pending = PARQUET_CONFIG.pendiente(
      fillRequired(PARQUET_CONFIG, {
        frontera: 'vinilo',
        zona: 'cocina-o-bano',
        base: 'no-lo-se',
      }),
      [],
    );
    assert.ok(pending.some((item) => /derivar|parquet/i.test(item)));
    assert.ok(pending.some((item) => /cocina o baño/i.test(item)));
    const viniloPending = VINILO_CONFIG.pendiente(
      fillRequired(VINILO_CONFIG, { frontera: 'vinilo-o-spc', zona: 'varias-zonas-con-bano' }),
      [],
    );
    assert.ok(viniloPending.some((item) => /baño/i.test(item)));
    assert.ok(pending.some((item) => /fotos/i.test(item)));
  });

  it('dispatches a complete product payload', () => {
    const data = fillRequired(QUITAR_GOTELE_CONFIG, {
      frontera: 'quitar-gotele-y-alisar',
      puntoPartida: 'gotele-firme',
      superficie: 'una-estancia',
      techos: 'no-tocar',
      pinturaParedes: 'no-solo-alisar',
      humedad: 'sin-senales',
      medidaModo: 'fotos',
    });
    const humedades = dispatchAlcanceBody(
      'reparacion-humedades',
      fillRequired(HUMEDADES_CONFIG, {
        frontera: 'clasificar-origen',
        aguaAhora: 'sigue-entrando',
        donde: ['techo'],
        sospecha: 'no-se-de-donde',
        vuelve: 'vuelve-despues-de-pintar-o-tapar',
        estancias: 'una-estancia',
        origenFinca: 'parece-de-este-piso',
        medidaModo: 'fotos',
      }) as unknown as Record<string, unknown>,
      [],
      {
        slug: 'reparacion-humedades',
        label: HUMEDADES_CONFIG.label,
        path: '/alcance-proyecto/reparacion-humedades',
        kind: 'product',
        productId: 'reparacion-humedades',
        scopeId: 'reparacion-humedades',
      },
    );
    assert.equal(humedades.ok, true);
    if (humedades.ok) {
      assert.match(humedades.summary.emailHtml, /Reparación de humedades/i);
      assert.match(humedades.summary.emailHtml, /no pintar encima/i);
    }
    const result = dispatchAlcanceBody(
      'quitar-gotele-alisar-paredes',
      data as unknown as Record<string, unknown>,
      ['pared.jpg'],
      {
        slug: 'quitar-gotele-alisar-paredes',
        label: QUITAR_GOTELE_CONFIG.label,
        path: '/alcance-proyecto/quitar-gotele-alisar-paredes',
        kind: 'product',
        productId: 'quitar-gotele-alisar-paredes',
        scopeId: 'quitar-gotele-alisar-paredes',
      },
    );
    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.match(result.summary.emailHtml, /Quitar gotelé/i);
    assert.match(result.summary.telegramHtml, /product/i);
  });
});

describe('resolveAlcanceServiceMeta live products', () => {
  it('resolves live product questionnaires outside next dev', () => {
    const product = resolveAlcanceServiceMeta('quitar-gotele-alisar-paredes');
    assert.equal(product.ok, true);
    if (!product.ok) return;
    assert.equal(product.meta.kind, 'product');
  });

  it('resolves live product questionnaires in development too', () => {
    const previous = process.env.NODE_ENV;
    process.env.NODE_ENV = 'development';
    try {
      const product = resolveAlcanceServiceMeta('reparacion-humedades');
      assert.equal(product.ok, true);
      if (!product.ok) return;
      assert.equal(product.meta.kind, 'product');
      assert.equal(
        product.meta.path,
        '/alcance-proyecto/reparacion-humedades',
      );
    } finally {
      process.env.NODE_ENV = previous;
    }
  });
});
