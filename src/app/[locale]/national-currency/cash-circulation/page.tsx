import React from 'react';

import CashCirculationWrapper from '@/components/PageSections/NationalCurrencySection/CashCirculation/CashCirculationWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('cashCirculation');
}
export default function Page() {
  return <CashCirculationWrapper />;
}
