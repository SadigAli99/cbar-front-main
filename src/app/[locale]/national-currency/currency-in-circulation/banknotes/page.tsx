import React from 'react';

import BanknoteCirculationWrapper from '@/components/PageSections/NationalCurrencySection/BanknoteCirculation/BanknoteCirculationWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('currencyCirculationBanknotes');
}
export default function Page() {
  return <BanknoteCirculationWrapper />;
}
