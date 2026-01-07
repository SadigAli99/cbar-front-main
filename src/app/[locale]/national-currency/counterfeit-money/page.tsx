import React from 'react';

import CounterfeitMoney from '@/components/PageSections/NationalCurrencySection/CounterfeitMoney/CounterfeitMoney';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('counterfeitMoney');
}
export default function Page() {
  return <CounterfeitMoney />;
}
