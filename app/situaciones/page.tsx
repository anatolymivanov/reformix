import {
  IntentHubPage,
  intentHubMetadata,
} from '@/lib/product-landings/hub-page';

export const metadata = intentHubMetadata('situaciones');

export default function SituacionesPage() {
  return <IntentHubPage slug="situaciones" />;
}
