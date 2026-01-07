import React from 'react';

import DataRevisionPolicy from '@/components/PageSections/StatisticsSection/DataRevisionPolicy/DataRevisionPolicy';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('statisticsDataRevision');
}
export default function Page() {
  return <DataRevisionPolicy />;
}
