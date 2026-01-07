import React from 'react';

import StatisticsPage from '@/components/PageSections/StatisticsSection/StatisticsPage/StatisticsPage';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('statistics');
}
export default function Page() {
  return <StatisticsPage />;
}
