import React from 'react';

import StatisticsCitizensAppealsWrapper from '@/components/PageSections/ConsumerRightsSection/StatisticsCitizensAppeals/StatisticsCitizensAppealsWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('statisticsCitizensAppeals');
}
export default function Page() {
  return <StatisticsCitizensAppealsWrapper />;
}
