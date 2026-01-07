import React from 'react';

import NSDP from '@/components/PageSections/StatisticsSection/NSDP/NSDP';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('nsdp');
}
export default function Page() {
  return <NSDP />;
}
