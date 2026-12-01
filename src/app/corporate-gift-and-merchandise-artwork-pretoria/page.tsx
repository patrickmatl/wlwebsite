import AreaLandingPage, { areaMetadata } from '@/components/AreaLandingPage';
import { getAreaPage } from '@/data/area-pages';

// All content for this page lives in src/data/areas/corporate-gift-and-merchandise-artwork-pretoria.ts.
const area = getAreaPage('corporate-gift-and-merchandise-artwork-pretoria');

export const metadata = areaMetadata(area);

export default function Page() {
  return <AreaLandingPage area={area} />;
}
