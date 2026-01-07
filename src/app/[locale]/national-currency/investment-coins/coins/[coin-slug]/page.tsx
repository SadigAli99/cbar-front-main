import React from 'react';

import InvestmentCoinsDetailWrapper from '@/components/PageSections/NationalCurrencySection/InvestmentCoinsDetail/InvestmentCoinsDetailWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('test', 'Details-test');
}

export default function Page() {
  return <InvestmentCoinsDetailWrapper />;
}
