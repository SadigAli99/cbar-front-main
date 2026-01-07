import React from 'react';

import SustainableFinance from '@/components/PageSections/FinancialStabilitySection/SustainableFinance/SustainableFinance';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('roadmapSustainableFinance');
}
export default function Page() {
  return <SustainableFinance />;
}
