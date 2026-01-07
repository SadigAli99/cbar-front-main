import React from 'react';

import InvestmentCoinList from '@/components/PageSections/NationalCurrencySection/InvestmentCoinList/InvestmentCoinList';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('investmentCoinsInner');
}
export default function Page() {
  return <InvestmentCoinList />;
}
