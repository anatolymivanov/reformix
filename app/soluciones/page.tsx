import {
  IntentHubPage,
  intentHubMetadata,
} from '@/lib/product-landings/hub-page';

export const metadata = intentHubMetadata('soluciones');

export default function SolucionesPage() {
  return <IntentHubPage slug="soluciones" />;
}
