'use client';

import { useCallback, useMemo } from 'react';
import {
  AlcanceDraftBanner,
  AlcanceFieldLabel,
  AlcanceNavButtons,
  AlcanceReviewBlocks,
  AlcanceSelectField,
  AlcanceStepProgress,
  AlcanceSuccessPanel,
  alcanceInputClass,
} from '@/app/components/forms/alcance-form-ui';
import { AlcanceContactStep } from '@/app/components/forms/alcance-contact-step';
import { AlcanceDocsStep } from '@/app/components/forms/alcance-docs-step';
import {
  AlcanceObraCoreFields,
  validateAlcanceObraStepFields,
} from '@/app/components/forms/alcance-obra-core-fields';
import {
  useAlcanceFormShell,
  validateAlcanceContactStep,
} from '@/app/components/forms/use-alcance-form-shell';
import {
  buildProductAlcanceReviewSections,
  emptyProductAlcancePayload,
  getProductAlcanceConfig,
  isProductFieldVisible,
  mergeProductAlcanceDraftAnswers,
  productFieldOptions,
  sanitizeProductAlcancePayload,
  toProductAlcanceDraftAnswers,
  toggleProductMultiValue,
  validateProductAlcanceStep,
  type AlcanceProductConfig,
  type AlcanceProductField,
  type AlcanceProductPayload,
} from '@/lib/alcance-product';
import { filterMunicipioSuggestions } from '@/lib/alcance-shared';

export default function AlcanceProductForm({ slug }: { slug: string }) {
  const config = getProductAlcanceConfig(slug);
  if (!config) return null;
  return <AlcanceProductFormInner config={config} />;
}

function AlcanceProductFormInner({ config }: { config: AlcanceProductConfig }) {
  const empty = useMemo(() => emptyProductAlcancePayload(config), [config]);
  const steps = useMemo(
    () => [...config.steps, 'Documentos', 'Contacto'] as const,
    [config],
  );
  const shell = useAlcanceFormShell<AlcanceProductPayload>({
    slug: config.slug,
    serviceDim: `alcance-${config.slug}`,
    empty,
    mergeDraft: (answers) =>
      sanitizeProductAlcancePayload(
        config,
        mergeProductAlcanceDraftAnswers(config, answers),
      ),
    toDraft: (data) => toProductAlcanceDraftAnswers(config, data),
    validateContactStep: validateAlcanceContactStep,
  });

  const patch = useCallback(
    (partial: Partial<AlcanceProductPayload>) => {
      shell.patch(
        sanitizeProductAlcancePayload(config, { ...shell.data, ...partial }),
      );
    },
    [config, shell],
  );

  const validateStep = (index: number): string | null => {
    if (index === 0 || index === 1) {
      const bodyError = validateProductAlcanceStep(config, shell.data, index);
      if (bodyError) return bodyError;
      if (index === 1) return validateAlcanceObraStepFields(shell.data);
    }
    if (index === shell.contactStep) return shell.validateContactFields();
    return null;
  };

  if (shell.submitStatus.type === 'success') {
    return <AlcanceSuccessPanel message={shell.submitStatus.message} />;
  }

  const municipioMatches = filterMunicipioSuggestions(String(shell.data.municipio));
  const municipioListId =
    municipioMatches.length > 0 ? `alcance-${config.slug}-municipio` : undefined;

  return (
    <form
      onSubmit={(e) => shell.handleSubmit(e, validateStep)}
      className="space-y-6"
      aria-labelledby="alcance-product-heading"
    >
      {shell.draftRestored && (
        <AlcanceDraftBanner onDismiss={() => shell.setDraftRestored(false)} />
      )}
      <AlcanceStepProgress step={shell.step} steps={steps} />

      {(shell.step === 0 || shell.step === 1) && (
        <div className="space-y-5">
          {config.fields
            .filter(
              (field) =>
                field.step === shell.step &&
                isProductFieldVisible(field, shell.data),
            )
            .map((field) => (
              <ProductField
                key={field.id}
                field={field}
                data={shell.data}
                onChange={(value) => patch({ [field.id]: value })}
              />
            ))}
          {shell.step === 1 && (
            <AlcanceObraCoreFields
              direccion={shell.data.direccion}
              codigoPostal={shell.data.codigoPostal}
              municipio={String(shell.data.municipio)}
              urgencia={shell.data.urgencia}
              horario={shell.data.horario}
              habitada={shell.data.habitada}
              municipioListId={municipioListId}
              municipioMatches={municipioMatches}
              onPatch={(p) => patch(p as Partial<AlcanceProductPayload>)}
            />
          )}
        </div>
      )}

      {shell.step === 2 && (
        <AlcanceDocsStep
          hint={config.docsHint}
          files={shell.files}
          fileError={shell.fileError}
          fileInputRef={shell.fileInputRef}
          onFilesSelected={shell.onFilesSelected}
          onRemove={(i) =>
            shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))
          }
        />
      )}

      {shell.step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks
            serviceLabel={config.label}
            sections={buildProductAlcanceReviewSections(
              config,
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
            privacyId={`alcance-${config.slug}-privacy`}
            privacyText={`y consiento el tratamiento de estos datos para preparar un presupuesto de ${config.label.toLowerCase()}.`}
            turnstileSiteKey={shell.turnstileSiteKey}
            turnstileRef={shell.turnstileRef}
            turnstileError={shell.turnstileError}
            onPatch={(p) => patch(p)}
            onPrivacyChange={shell.setPrivacyConsent}
            onMarkStarted={shell.markStarted}
          />
        </div>
      )}

      {shell.stepError && (
        <p className="text-sm text-red-600" role="alert">
          {shell.stepError}
        </p>
      )}
      {shell.submitStatus.type === 'error' && (
        <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">
          {shell.submitStatus.message}
        </div>
      )}

      <AlcanceNavButtons
        step={shell.step}
        lastStep={steps.length - 1}
        isSubmitting={shell.isSubmitting}
        onBack={shell.goBack}
        onNext={() => shell.goNext(validateStep)}
      />
    </form>
  );
}

function ProductField({
  field,
  data,
  onChange,
}: {
  field: AlcanceProductField;
  data: AlcanceProductPayload;
  onChange: (value: string | string[]) => void;
}) {
  const required = Boolean(field.required || field.requiredWhen);
  if (field.kind === 'text') {
    const value = String(data[field.id] ?? '');
    const isLong = (field.maxLength ?? 0) > 80;
    return (
      <div>
        <AlcanceFieldLabel required={required}>{field.label}</AlcanceFieldLabel>
        {isLong ? (
          <textarea
            className={alcanceInputClass}
            rows={3}
            maxLength={field.maxLength}
            value={value}
            onChange={(e) =>
              onChange(
                field.maxLength
                  ? e.target.value.slice(0, field.maxLength)
                  : e.target.value,
              )
            }
          />
        ) : (
          <input
            className={alcanceInputClass}
            value={value}
            placeholder={field.placeholder}
            onChange={(e) => onChange(e.target.value)}
          />
        )}
      </div>
    );
  }

  const options = productFieldOptions(field, data);
  if (field.kind === 'multi') {
    const selected = Array.isArray(data[field.id])
      ? (data[field.id] as string[])
      : [];
    return (
      <fieldset>
        <legend className="block text-sm font-medium text-brand-text-heading mb-2">
          {field.label}
          {required ? <span className="text-red-500"> *</span> : null}
        </legend>
        <div className="space-y-2">
          {options.map((opt) => (
            <label key={opt.value} className="flex items-start gap-2 text-sm">
              <input
                type="checkbox"
                className="mt-1 accent-brand-accent"
                checked={selected.includes(opt.value)}
                onChange={() =>
                  onChange(toggleProductMultiValue(field, selected, opt.value))
                }
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  return (
    <AlcanceSelectField
      label={field.label}
      required={required}
      value={String(data[field.id] ?? '')}
      options={[...options]}
      onChange={onChange}
    />
  );
}
