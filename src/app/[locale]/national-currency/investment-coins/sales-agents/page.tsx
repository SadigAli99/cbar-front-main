import React from 'react';

import InvestmentSalesAgent from '@/components/PageSections/NationalCurrencySection/InvestmentSalesAgent/InvestmentSalesAgent';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('investmentSalesAgents');
}
export default function Page() {
  return <InvestmentSalesAgent />;
}
