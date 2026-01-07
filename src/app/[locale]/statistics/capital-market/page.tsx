import React from 'react';

import CapitalMarket from '@/components/PageSections/StatisticsSection/CapitalMarket/CapitalMarket';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('statisticsCapitalMarket');
}
export default function Page() {
  return <CapitalMarket />;
}
