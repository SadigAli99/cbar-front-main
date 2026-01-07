import React from 'react';

import InvestmentCompanies from '@/components/PageSections/MarketActorsSection/InvestmentCompanies/InvestmentCompanies';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('investmentCompanies');
}
export default function Page() {
  return <InvestmentCompanies />;
}
