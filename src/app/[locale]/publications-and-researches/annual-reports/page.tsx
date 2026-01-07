import React from 'react';

import AnnualReportWrapper from '@/components/PageSections/PublicationSection/AnnualReport/AnnualReportWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('annualReports');
}
export default function Page() {
  return <AnnualReportWrapper />;
}
