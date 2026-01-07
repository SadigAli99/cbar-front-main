import React from 'react';

import StockExchange from '@/components/PageSections/MarketActorsSection/StockExchange/StockExchange';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('stockExchange');
}
export default function Page() {
  return <StockExchange />;
}
