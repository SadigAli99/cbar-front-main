import React from 'react';

import FinancialDevelopmentStrategy from '@/components/PageSections/StrategySection/FinancialDevelopmentStrategy/FinancialDevelopmentStrategy';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('strategyInner');
}
export default function Page() {
  return <FinancialDevelopmentStrategy />;
}
