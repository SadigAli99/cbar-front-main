import React from 'react';

import Insurance from '@/components/PageSections/StatisticsSection/Insurance/Insurance';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('statisticsInsurance');
}
export default function Page() {
  return <Insurance />;
}
