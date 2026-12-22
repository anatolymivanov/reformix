'use client';

import {
  AlcanceDraftBanner,
  AlcanceFieldLabel,
  AlcanceNavButtons,
  AlcanceReviewBlocks,
  AlcanceSelectField,
  AlcanceStepProgress,
  AlcanceSuccessPanel,
  alcanceInputClass,
  type AlcanceSelectOption,
} from '@/app/components/forms/alcance-form-ui';
import { AlcanceContactStep } from '@/app/components/forms/alcance-contact-step';
import { AlcanceDocsStep } from '@/app/components/forms/alcance-docs-step';
import {
  AlcanceObraCoreFields,
  SI_NO_SE_OPTIONS,
  validateAlcanceObraStepFields,
} from '@/app/components/forms/alcance-obra-core-fields';
import {
  useAlcanceFormShell,
  validateAlcanceContactStep,
} from '@/app/components/forms/use-alcance-form-shell';
import {
  CAMBIO_BANERA_SERVICE_LABEL,
  CAMBIO_BANERA_SLUG,
  EMPTY_CAMBIO_BANERA_PAYLOAD,
  buildCambioBaneraReviewSections,
  mergeCambioBaneraDraftAnswers,
  toCambioBaneraDraftAnswers,
  type AlcanceCambioBaneraPayload,
} from '@/lib/alcance-cambio-banera';
import { filterMunicipioSuggestions } from '@/lib/alcance-shared';

const STEPS = [
  'El cambio',
  'Zona de ducha',
  'Medidas',
  'Documentos',
  'Contacto',
] as const;

const PUNTO: AlcanceSelectOption[] = [
  { value: 'banera-instalada', label: 'Bañera instalada' },
  { value: 'ya-hay-plato', label: 'Ya hay plato de ducha' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ALCANCE: AlcanceSelectOption[] = [
  {
    value: 'solo-zona-ducha',
    label: 'Solo zona ducha (retirar bañera + plato; inodoro y lavabo se quedan)',
  },
  {
    value: 'tambien-resto-bano',
    label: 'También resto del baño (inodoro, lavabo u otras paredes)',
  },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const MAMPARA: AlcanceSelectOption[] = [
  { value: 'incluir-en-esta-obra', label: 'Incluir mampara en esta obra' },
  { value: 'ya-esta-puesta', label: 'La mampara ya está puesta' },
  { value: 'sin-mampara', label: 'Sin mampara' },
  {
    value: 'solo-mampara',
    label: 'Solo mampara (plato o bañera ya están; solo cristal)',
  },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const MATERIALES: AlcanceSelectOption[] = [
  { value: 'reformix', label: 'Aporta Reformix' },
  { value: 'cliente', label: 'Aporta el cliente' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const DESAGUE: AlcanceSelectOption[] = [
  { value: 'misma-posicion', label: 'Se queda en el mismo sitio' },
  { value: 'mover-desague', label: 'Hay que mover el desagüe' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ALICATADO: AlcanceSelectOption[] = [
  {
    value: 'remate-minimo',
    label: 'Remate de pared y hueco que deja la bañera',
  },
  { value: 'rehacer-paredes-ducha', label: 'Rehacer paredes de la ducha' },
  {
    value: 'rehacer-paredes-y-suelo',
    label: 'Rehacer paredes y suelo de la zona',
  },
  { value: 'no-toca', label: 'No se toca' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const IMPERMEAB: AlcanceSelectOption[] = [
  { value: 'sin-senales', label: 'Sin señales de humedad' },
  { value: 'humedad-juntas', label: 'Humedad o juntas abiertas' },
  { value: 'plato-obra', label: 'Plato de obra' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const GRIFERIA: AlcanceSelectOption[] = [
  { value: 'misma', label: 'Se queda la misma' },
  { value: 'nueva', label: 'Grifería nueva' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const MEDIDA: AlcanceSelectOption[] = [
  { value: 'fotos', label: 'Con fotos' },
  { value: 'cm-aprox', label: 'Medidas aproximadas en cm' },
  { value: 'medir-visita', label: 'Medir en visita' },
];
const HABITABILIDAD: AlcanceSelectOption[] = [
  { value: 'otro-bano-ok', label: 'Hay otro baño usable' },
  { value: 'unico-bano', label: 'Único baño en la vivienda' },
  { value: 'provisional', label: 'Solución provisional' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcanceCambioBaneraForm() {
  const shell = useAlcanceFormShell<AlcanceCambioBaneraPayload>({
    slug: CAMBIO_BANERA_SLUG,
    serviceDim: 'alcance-cambio-banera-por-ducha',
    empty: EMPTY_CAMBIO_BANERA_PAYLOAD,
    mergeDraft: mergeCambioBaneraDraftAnswers,
    toDraft: toCambioBaneraDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
    contactStep: 4,
  });

  const validateStep = (index: number): string | null => {
    const data = shell.data;
    if (index === 0) {
      if (!data.puntoPartida || !data.alcanceBano || !data.mampara || !data.materiales) {
        return 'Completa el cambio de bañera por ducha.';
      }
    }
    if (index === 1) {
      if (!data.desague || !data.alicatadoZona || !data.impermeabilizacion) {
        return 'Completa la zona de ducha.';
      }
    }
    if (index === 2) {
      if (!data.medidaModo || !data.habitabilidad) {
        return 'Completa medidas y habitabilidad.';
      }
      if (data.medidaModo === 'cm-aprox' && !data.medidaValor?.trim()) {
        return 'Indica el largo × ancho aproximados (cm).';
      }
      const obraErr = validateAlcanceObraStepFields(data);
      if (obraErr) return obraErr;
    }
    if (index === shell.contactStep) return shell.validateContactFields();
    return null;
  };

  if (shell.submitStatus.type === 'success') {
    return <AlcanceSuccessPanel message={shell.submitStatus.message} />;
  }

  const municipioMatches = filterMunicipioSuggestions(shell.data.municipio);
  const municipioListId =
    municipioMatches.length > 0 ? 'alcance-cambio-banera-municipio' : undefined;

  return (
    <form
      onSubmit={(e) => shell.handleSubmit(e, validateStep)}
      className="space-y-6"
    >
      {shell.draftRestored && (
        <AlcanceDraftBanner onDismiss={() => shell.setDraftRestored(false)} />
      )}
      <AlcanceStepProgress step={shell.step} steps={STEPS} />

      {shell.step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField
            label="¿Qué hay ahora en la zona?"
            required
            value={shell.data.puntoPartida}
            options={PUNTO}
            onChange={(v) =>
              shell.patch({
                puntoPartida: v as AlcanceCambioBaneraPayload['puntoPartida'],
              })
            }
          />
          <AlcanceSelectField
            label="¿Qué entra en esta obra?"
            required
            value={shell.data.alcanceBano}
            options={ALCANCE}
            onChange={(v) =>
              shell.patch({
                alcanceBano: v as AlcanceCambioBaneraPayload['alcanceBano'],
              })
            }
          />
          <AlcanceSelectField
            label="¿Qué hacemos con la mampara?"
            required
            value={shell.data.mampara}
            options={MAMPARA}
            onChange={(v) =>
              shell.patch({ mampara: v as AlcanceCambioBaneraPayload['mampara'] })
            }
          />
          <AlcanceSelectField
            label="¿Quién aporta plato, mampara y azulejos?"
            required
            value={shell.data.materiales}
            options={MATERIALES}
            onChange={(v) =>
              shell.patch({
                materiales: v as AlcanceCambioBaneraPayload['materiales'],
              })
            }
          />
        </div>
      )}

      {shell.step === 1 && (
        <div className="space-y-5">
          <AlcanceSelectField
            label="¿El desagüe del plato se queda en el mismo sitio?"
            required
            value={shell.data.desague}
            options={DESAGUE}
            onChange={(v) =>
              shell.patch({ desague: v as AlcanceCambioBaneraPayload['desague'] })
            }
          />
          <AlcanceSelectField
            label="¿Qué pasa con las paredes y el suelo de la zona de ducha?"
            required
            value={shell.data.alicatadoZona}
            options={ALICATADO}
            onChange={(v) =>
              shell.patch({
                alicatadoZona: v as AlcanceCambioBaneraPayload['alicatadoZona'],
              })
            }
          />
          <AlcanceSelectField
            label="¿Hay humedad, juntas abiertas o plato de obra?"
            required
            value={shell.data.impermeabilizacion}
            options={IMPERMEAB}
            onChange={(v) =>
              shell.patch({
                impermeabilizacion:
                  v as AlcanceCambioBaneraPayload['impermeabilizacion'],
              })
            }
          />
          <AlcanceSelectField
            label="¿La grifería de la ducha se queda o se cambia?"
            value={shell.data.griferia}
            options={GRIFERIA}
            onChange={(v) =>
              shell.patch({
                griferia: v as AlcanceCambioBaneraPayload['griferia'],
              })
            }
          />
        </div>
      )}

      {shell.step === 2 && (
        <div className="space-y-5">
          <AlcanceSelectField
            label="¿Cómo conoces el hueco de la zona de ducha?"
            required
            value={shell.data.medidaModo}
            options={MEDIDA}
            onChange={(v) =>
              shell.patch({
                medidaModo: v as AlcanceCambioBaneraPayload['medidaModo'],
              })
            }
          />
          {shell.data.medidaModo === 'cm-aprox' && (
            <div>
              <AlcanceFieldLabel required>
                Largo × ancho aproximados (cm)
              </AlcanceFieldLabel>
              <input
                className={alcanceInputClass}
                value={shell.data.medidaValor || ''}
                onChange={(e) => shell.patch({ medidaValor: e.target.value })}
                placeholder="ej. 140 × 70"
              />
            </div>
          )}
          <AlcanceSelectField
            label="Durante la obra, ¿hay otro baño usable?"
            required
            value={shell.data.habitabilidad}
            options={HABITABILIDAD}
            onChange={(v) =>
              shell.patch({
                habitabilidad: v as AlcanceCambioBaneraPayload['habitabilidad'],
              })
            }
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <AlcanceSelectField
              label="¿Ascensor para escombros y material?"
              value={shell.data.ascensor}
              options={SI_NO_SE_OPTIONS}
              onChange={(v) =>
                shell.patch({
                  ascensor: v as AlcanceCambioBaneraPayload['ascensor'],
                })
              }
            />
            <AlcanceSelectField
              label="¿Descarga cerca (parking / entrada)?"
              value={shell.data.descarga}
              options={SI_NO_SE_OPTIONS}
              onChange={(v) =>
                shell.patch({
                  descarga: v as AlcanceCambioBaneraPayload['descarga'],
                })
              }
            />
          </div>
          <div>
            <AlcanceFieldLabel>
              ¿Algo crítico (humedades, barras, recorridos, cocina, comunidad,
              obra empezada)?
            </AlcanceFieldLabel>
            <textarea
              className={alcanceInputClass}
              rows={3}
              maxLength={400}
              value={shell.data.notas || ''}
              onChange={(e) => shell.patch({ notas: e.target.value.slice(0, 400) })}
            />
          </div>
          <AlcanceObraCoreFields
            direccion={shell.data.direccion}
            codigoPostal={shell.data.codigoPostal}
            municipio={shell.data.municipio}
            urgencia={shell.data.urgencia}
            horario={shell.data.horario}
            habitada={shell.data.habitada}
            municipioListId={municipioListId}
            municipioMatches={municipioMatches}
            onPatch={(p) => shell.patch(p as Partial<AlcanceCambioBaneraPayload>)}
          />
        </div>
      )}

      {shell.step === 3 && (
        <AlcanceDocsStep
          hint="Fotos del estado actual: bañera entera, desagüe / pie de bañera, paredes de la zona, suelo / hueco que deja la bañera y juntas / humedad si hay. Croquis del hueco si no hay medidas. No es obligatorio."
          files={shell.files}
          fileError={shell.fileError}
          fileInputRef={shell.fileInputRef}
          onFilesSelected={shell.onFilesSelected}
          onRemove={(i) =>
            shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))
          }
        />
      )}

      {shell.step === 4 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks
            serviceLabel={CAMBIO_BANERA_SERVICE_LABEL}
            sections={buildCambioBaneraReviewSections(
              shell.data,
              shell.files.map((f) => f.name),
            )}
            onEditStep={(s) => shell.setStep(s)}
          />
          <AlcanceContactStep
            nombre={shell.data.nombre}
            apellidos={shell.data.apellidos}
            phone={shell.data.phone}
            email={shell.data.email}
            privacyConsent={shell.privacyConsent}
            privacyId="alcance-cambio-banera-privacy"
            privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto del cambio de bañera por ducha."
            turnstileSiteKey={shell.turnstileSiteKey}
            turnstileRef={shell.turnstileRef}
            turnstileError={shell.turnstileError}
            onPatch={(p) => shell.patch(p)}
            onPrivacyChange={shell.setPrivacyConsent}
            onMarkStarted={shell.markStarted}
          />
        </div>
      )}

      {shell.stepError && (
        <p className="text-sm text-red-600">{shell.stepError}</p>
      )}
      {shell.submitStatus.type === 'error' && (
        <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">
          {shell.submitStatus.message}
        </div>
      )}

      <AlcanceNavButtons
        step={shell.step}
        lastStep={STEPS.length - 1}
        isSubmitting={shell.isSubmitting}
        onBack={shell.goBack}
        onNext={() => shell.goNext(validateStep)}
      />
    </form>
  );
}
