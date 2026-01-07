import React from 'react';

import CurrencyLegislation from '@/components/PageSections/NationalCurrencySection/CurrencyLegislation/CurrencyLegislation';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('currencyLegislation');
}
export default function Page() {
  return <CurrencyLegislation />;
}
