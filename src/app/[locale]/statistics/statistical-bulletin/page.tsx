import React from 'react';

import StatisticalBulletin from '@/components/PageSections/StatisticsSection/StatisticalBulletin/StatisticalBulletin';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('statisticalBulletin');
}
export default function Page() {
  return <StatisticalBulletin />;
}
