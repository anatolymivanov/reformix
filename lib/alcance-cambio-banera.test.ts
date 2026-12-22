import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EMPTY_CAMBIO_BANERA_PAYLOAD,
  buildCambioBaneraPendiente,
  validateCambioBaneraAlcancePayload,
  type AlcanceCambioBaneraPayload,
} from './alcance-cambio-banera.ts';

function basePayload(
  overrides: Partial<AlcanceCambioBaneraPayload> = {},
): AlcanceCambioBaneraPayload {
  return {
    ...EMPTY_CAMBIO_BANERA_PAYLOAD,
    puntoPartida: 'banera-instalada',
    alcanceBano: 'solo-zona-ducha',
    mampara: 'incluir-en-esta-obra',
    materiales: 'reformix',
    desague: 'misma-posicion',
    alicatadoZona: 'remate-minimo',
    impermeabilizacion: 'sin-senales',
    medidaModo: 'fotos',
    habitabilidad: 'otro-bano-ok',
    direccion: 'Carrer de Provença 100',
    codigoPostal: '08029',
    municipio: 'Barcelona',
    urgencia: 'sin-prisa',
    horario: 'laboral',
    habitada: 'si',
    nombre: 'Juliana',
    apellidos: 'Nastaro García',
    phone: '674610599',
    email: 'j@example.com',
    privacyConsent: true,
    ...overrides,
  };
}

describe('validateCambioBaneraAlcancePayload', () => {
  it('accepts a complete product payload', () => {
    assert.equal(validateCambioBaneraAlcancePayload(basePayload()), null);
  });

  it('requires cm when medidaModo is cm-aprox', () => {
    assert.match(
      validateCambioBaneraAlcancePayload(
        basePayload({ medidaModo: 'cm-aprox', medidaValor: '' }),
      ) || '',
      /cm/i,
    );
  });

  it('allows optional griferia / ascensor / descarga', () => {
    assert.equal(
      validateCambioBaneraAlcancePayload(
        basePayload({ griferia: '', ascensor: '', descarga: '' }),
      ),
      null,
    );
  });
});

describe('buildCambioBaneraPendiente', () => {
  it('flags baño entero, mampara-only, suelo and unique bathroom', () => {
    const pending = buildCambioBaneraPendiente(
      basePayload({
        alcanceBano: 'tambien-resto-bano',
        mampara: 'solo-mampara',
        alicatadoZona: 'rehacer-paredes-y-suelo',
        habitabilidad: 'unico-bano',
        notas: 'hace falta barras de apoyo',
      }),
      [],
    );
    assert.ok(pending.some((p) => /reforma de baño/i.test(p)));
    assert.ok(pending.some((p) => /mamparas/i.test(p)));
    assert.ok(pending.some((p) => /suelo/i.test(p)));
    assert.ok(pending.some((p) => /único baño/i.test(p)));
    assert.ok(pending.some((p) => /baño adaptado/i.test(p)));
  });
});
