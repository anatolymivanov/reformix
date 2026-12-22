import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import IntentHubTemplate from '@/app/components/product-landings/IntentHubTemplate';
import { generateStandardMetadata } from '@/lib/metadata-utils';
import { getSiteUrl } from '@/lib/site-url';
import {
  canPublishIntentHub,
  canRenderIntentHub,
} from './registry';
import { INTENT_HUB_COPY, type IntentHubSlug } from './hub-copy';

export function intentHubMetadata(slug: IntentHubSlug): Metadata {
  if (!canRenderIntentHub(slug)) {
    return { title: 'Página no encontrada', robots: { index: false, follow: false } };
  }
  const copy = INTENT_HUB_COPY[slug];
  const url = `${getSiteUrl()}/${slug}`;
  const live = canPublishIntentHub(slug);
  return {
    title: copy.title,
    description: copy.description,
    ...generateStandardMetadata({
      title: copy.title,
      description: copy.description,
      url,
      pagePath: `/${slug}`,
      image: copy.image,
      robots: live
        ? { index: true, follow: true }
        : { index: false, follow: false },
    }),
  };
}

export function IntentHubPage({ slug }: { slug: IntentHubSlug }) {
  if (!canRenderIntentHub(slug)) notFound();
  return <IntentHubTemplate slug={slug} />;
}
