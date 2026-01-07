import React from 'react';

import MacroeconomicIndicators from '@/components/PageSections/StatisticsSection/MacroeconomicIndicators/MacroeconomicIndicators';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('macroeconomicStatistics');
}
export default function Page() {
  return <MacroeconomicIndicators />;
}
