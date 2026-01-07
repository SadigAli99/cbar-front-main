import React from 'react';

import Methodology from '@/components/PageSections/StatisticsSection/Methodology/Methodology';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('statisticsMethodology');
}
export default function Page() {
  return <Methodology />;
}
