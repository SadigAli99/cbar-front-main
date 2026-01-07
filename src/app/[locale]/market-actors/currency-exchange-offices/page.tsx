import React from 'react';

import CurrencyExchangeOffices from '@/components/PageSections/MarketActorsSection/CurrencyExchangeOffices/CurrencyExchangeOffices';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('currencyExchangeOffices');
}
export default function Page() {
  return <CurrencyExchangeOffices />;
}
