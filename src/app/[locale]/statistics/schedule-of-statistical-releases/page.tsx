import React from 'react';

import ReleaseScheduleWrapper from '@/components/PageSections/StatisticsSection/ReleaseSchedule/ReleaseScheduleWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('statisticalReleases');
}
export default function Page() {
  return <ReleaseScheduleWrapper />;
}
