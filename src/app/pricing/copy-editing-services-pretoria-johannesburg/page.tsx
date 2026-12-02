import PriceListPage from '@/components/PriceListPage';
import { CONTENT } from './content';

// A server component with no animation. Everything the page says is in ./content.ts.
export default function CopyEditingServicesPage() {
  return <PriceListPage {...CONTENT} />;
}
