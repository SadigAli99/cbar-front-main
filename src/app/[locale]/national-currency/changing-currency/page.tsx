import React from 'react';

import ChangingCurrency from '@/components/PageSections/NationalCurrencySection/ChangingCurrency/ChangingCurrency';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('changingCurrency');
}
export default function Page() {
  return <ChangingCurrency />;
}
