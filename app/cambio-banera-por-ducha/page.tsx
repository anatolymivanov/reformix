import {
  ProductPage,
  productPageMetadata,
} from '@/lib/product-landings/product-page';

export const metadata = productPageMetadata('cambio-banera-por-ducha');

export default function CambioBaneraPorDuchaPage() {
  return <ProductPage productId="cambio-banera-por-ducha" />;
}
