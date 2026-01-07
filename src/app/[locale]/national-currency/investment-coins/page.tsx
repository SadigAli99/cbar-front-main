import React from 'react';

import InvestmentCoins from '@/components/PageSections/NationalCurrencySection/InvestmentCoins/InvestmentCoins';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('investmentCoins');
}
export default function Page() {
  return <InvestmentCoins />;
}
