import React from 'react';

import CoinCirculationWrapper from '@/components/PageSections/NationalCurrencySection/CoinCirculation/CoinCirculationWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('currencyCirculationCoins');
}
export default function Page() {
  return <CoinCirculationWrapper />;
}
