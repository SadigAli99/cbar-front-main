import React from 'react';

import FinancialStabilityEventsWrapper from '@/components/PageSections/FinancialStabilitySection/FinancialStabilityEvents/FinancialStabilityEventsWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('financialStabilityEvents');
}
export default function Page() {
  return <FinancialStabilityEventsWrapper />;
}
