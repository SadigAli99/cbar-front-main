import React from 'react';

import ExternalSector from '@/components/PageSections/StatisticsSection/ExternalSector /ExternalSector';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('externalStatistics');
}
export default function Page() {
  return <ExternalSector />;
}
