'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import {
  inferProfilerPrior,
  listProfilerDestinations,
  PROFILER_INTENTS,
  profilerFocusOptions,
  profilerNeedsFocus,
  type ProfilerFocusId,
  type ProfilerIntentId,
  type ProfilerOption,
  type ProfilerPrior,
} from '@/lib/product-landings/profiler';
import { readVisitTrail } from '@/lib/visit-trail';

type Step = 'intent' | 'focus' | 'results';

const EMPTY_PRIOR: ProfilerPrior = { suggestedProductIds: [] };

function OptionGrid({
  options,
  selectedId,
  onSelect,
  dense = false,
}: {
  options: readonly ProfilerOption[];
  selectedId?: string;
  onSelect: (id: string) => void;
  dense?: boolean;
}) {
  return (
    <div
      className={
        dense
          ? 'grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3'
          : 'grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3'
      }
    >
      {options.map((option) => {
        const selected = option.id === selectedId;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelect(option.id)}
            className={`rounded-xl border text-left transition ${
              dense ? 'px-3.5 py-3' : 'px-4 py-4'
            } ${
              selected
                ? 'border-brand-primary bg-brand-primary/5 ring-1 ring-brand-primary'
                : 'border-gray-200 bg-white hover:border-brand-primary/40 hover:bg-gray-50'
            }`}
          >
            <span className="block text-sm font-semibold text-brand-text-heading sm:text-base">
              {option.label}
            </span>
            {option.hint ? (
              <span className="mt-1 block text-xs text-brand-text-body sm:text-sm">
                {option.hint}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export default function HomeProfiler() {
  const [prior, setPrior] = useState<ProfilerPrior>(EMPTY_PRIOR);
  const [step, setStep] = useState<Step>('intent');
  const [intentId, setIntentId] = useState<ProfilerIntentId | undefined>();
  const [focusId, setFocusId] = useState<ProfilerFocusId | undefined>();
  const [acceptedPrior, setAcceptedPrior] = useState(false);

  useEffect(() => {
    setPrior(inferProfilerPrior(readVisitTrail().paths));
  }, []);

  const focusOptions = intentId ? profilerFocusOptions(intentId) : [];
  const destinations = useMemo(() => {
    if (!intentId) return [];
    return listProfilerDestinations({
      intentId,
      focusId,
      priorProductIds: prior.suggestedProductIds,
    });
  }, [intentId, focusId, prior.suggestedProductIds]);

  function reset() {
    setStep('intent');
    setIntentId(undefined);
    setFocusId(undefined);
    setAcceptedPrior(false);
  }

  function selectIntent(id: string) {
    const next = id as ProfilerIntentId;
    setIntentId(next);
    setFocusId(undefined);
    if (profilerNeedsFocus(next)) {
      setStep('focus');
      return;
    }
    setStep('results');
  }

  function selectFocus(id: string) {
    setFocusId(id as ProfilerFocusId);
    setStep('results');
  }

  function applyPrior() {
    if (!prior.intentId) return;
    setAcceptedPrior(true);
    setIntentId(prior.intentId);
    if (prior.focusId && profilerNeedsFocus(prior.intentId)) {
      setFocusId(prior.focusId);
      setStep('results');
      return;
    }
    if (profilerNeedsFocus(prior.intentId)) {
      setStep('focus');
      return;
    }
    setStep('results');
  }

  const showPriorChip =
    !acceptedPrior &&
    step === 'intent' &&
    Boolean(prior.resumeLabel || prior.intentId);

  return (
    <section
      id="que-necesitas"
      className="relative scroll-mt-24 border-y border-gray-100 bg-gradient-to-b from-gray-50 to-white py-16 md:py-20"
      aria-labelledby="profiler-heading"
    >
      <div className="container mx-auto max-w-5xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="profiler-heading"
            className="text-3xl font-bold text-brand-text-heading md:text-4xl"
          >
            ¿Qué trabajo o reforma buscas?
          </h2>
          <p className="mt-4 text-lg text-brand-text-body">
            Dos pasos: el tipo de necesidad y la opción que más se acerca. Te
            llevamos a la página correcta.
          </p>
        </div>

        {showPriorChip ? (
          <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={applyPrior}
              className="rounded-full border border-brand-primary/30 bg-white px-4 py-2 text-sm font-medium text-brand-primary transition hover:bg-brand-primary/5"
            >
              ¿Sigues con{' '}
              {prior.resumeLabel ?? 'lo que estabas viendo'}?
            </button>
            <button
              type="button"
              onClick={() => setAcceptedPrior(true)}
              className="text-sm text-brand-text-body underline-offset-2 hover:underline"
            >
              Empezar de nuevo
            </button>
          </div>
        ) : null}

        <div className="mt-10">
          {step === 'intent' ? (
            <div className="space-y-6">
              <p className="text-sm font-medium text-brand-text-body">
                Paso 1 · ¿Por dónde empezamos?
              </p>
              <OptionGrid
                options={PROFILER_INTENTS}
                selectedId={intentId}
                onSelect={selectIntent}
              />
            </div>
          ) : null}

          {step === 'focus' && intentId ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-medium text-brand-text-body">
                  Paso 2 · ¿Cuál se acerca más?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStep('intent');
                    setFocusId(undefined);
                  }}
                  className="text-sm text-brand-primary underline-offset-2 hover:underline"
                >
                  Cambiar el punto de partida
                </button>
              </div>
              <OptionGrid
                options={focusOptions}
                selectedId={focusId}
                onSelect={selectFocus}
                dense
              />
            </div>
          ) : null}

          {step === 'results' && intentId ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-medium text-brand-text-body">
                  Aquí tienes caminos útiles
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="text-sm text-brand-primary underline-offset-2 hover:underline"
                >
                  Volver a empezar
                </button>
              </div>
              <ul className="space-y-3">
                {destinations.map((item) => (
                  <li key={`${item.kind}-${item.href}-${item.label}`}>
                    <Link
                      href={item.href}
                      className="flex flex-col rounded-xl border border-gray-200 bg-white px-5 py-4 transition hover:border-brand-primary/40 hover:shadow-sm sm:flex-row sm:items-center sm:justify-between"
                    >
                      <span>
                        <span className="block font-semibold text-brand-text-heading">
                          {item.label}
                        </span>
                        {item.blurb ? (
                          <span className="mt-1 block text-sm text-brand-text-body">
                            {item.blurb}
                          </span>
                        ) : null}
                      </span>
                      <span className="mt-3 text-sm font-medium text-brand-primary sm:mt-0">
                        {item.kind === 'contact' ? 'Contactar' : 'Ver'} →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
