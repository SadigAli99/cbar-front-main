import React from 'react';

import RegulationControl from '@/components/PageSections/FinancialStabilitySection/RegulationControl/RegulationControl';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('regulationControl');
}
export default function Page() {
  return <RegulationControl />;
}
