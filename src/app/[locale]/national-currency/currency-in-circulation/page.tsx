import React from 'react';

import CurrencyCirculation from '@/components/PageSections/NationalCurrencySection/CurrencyCirculation/CurrencyCirculation';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('currencyCirculation');
}
export default function Page() {
  return <CurrencyCirculation />;
}
