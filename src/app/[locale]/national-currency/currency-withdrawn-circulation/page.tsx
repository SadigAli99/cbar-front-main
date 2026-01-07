import React from 'react';

import CurrencyWithDrawnCirculation from '@/components/PageSections/NationalCurrencySection/CurrencyWithDrawnCirculation/CurrencyWithDrawnCirculation';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('currencyWithDrawnCirculation');
}
export default function Page() {
  return <CurrencyWithDrawnCirculation />;
}
