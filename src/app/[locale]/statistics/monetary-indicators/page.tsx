import React from 'react';

import MonetaryIndicators from '@/components/PageSections/StatisticsSection/MonetaryIndicators/MonetaryIndicators';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('monetaryStatistics');
}
export default function Page() {
  return <MonetaryIndicators />;
}
