import React from 'react';

import InvestmentSecurities from '@/components/PageSections/MarketActorsSection/InvestmentSecurities/InvestmentSecurities';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('investmentSecurities');
}
export default function Page() {
  return <InvestmentSecurities />;
}
