import React from 'react';

import WithDrawnBanknoteCirculationWrapper from '@/components/PageSections/NationalCurrencySection/WithDrawnBanknoteCirculation/WithDrawnBanknoteCirculationWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('currencyWithDrawnCirculationBanknotes');
}
export default function Page() {
  return <WithDrawnBanknoteCirculationWrapper />;
}
