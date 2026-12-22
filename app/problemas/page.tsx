import {
  IntentHubPage,
  intentHubMetadata,
} from '@/lib/product-landings/hub-page';

export const metadata = intentHubMetadata('problemas');

export default function ProblemasPage() {
  return <IntentHubPage slug="problemas" />;
}
