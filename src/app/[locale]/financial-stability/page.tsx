import React from 'react';

import FinancialStability from '@/components/PageSections/FinancialStabilitySection/FinancialStability/FinancialStability';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('aboutFinancialStability');
}
export default function Page() {
  return <FinancialStability />;
}
