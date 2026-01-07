import React from 'react';

import CreditInstitutions from '@/components/PageSections/StatisticsSection/CreditInstitutions/CreditInstitutions';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('creditInstitutionsStatistics');
}
export default function Page() {
  return <CreditInstitutions />;
}
