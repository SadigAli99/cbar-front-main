import React from 'react';

import WithDrawnCoinCirculationWrapper from '@/components/PageSections/NationalCurrencySection/WithDrawnCoinCirculation/WithDrawnCoinCirculationWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('currencyWithDrawnCirculationCoins');
}
export default function Page() {
  return <WithDrawnCoinCirculationWrapper />;
}
