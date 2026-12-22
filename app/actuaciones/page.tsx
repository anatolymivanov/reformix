import {
  IntentHubPage,
  intentHubMetadata,
} from '@/lib/product-landings/hub-page';

export const metadata = intentHubMetadata('actuaciones');

export default function ActuacionesPage() {
  return <IntentHubPage slug="actuaciones" />;
}
