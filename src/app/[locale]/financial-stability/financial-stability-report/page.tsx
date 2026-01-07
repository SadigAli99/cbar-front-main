import React from 'react';

import Report from '@/components/PageSections/FinancialStabilitySection/Report/Report';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('financialStabilityReport');
}
export default function Page() {
  return <Report />;
}
