import React from 'react';

import InterSectoralFinancialFlow from '@/components/PageSections/PublicationSection/InterSectoralFinancialFlow/InterSectoralFinancialFlow';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('intersectoralFinancialFlows');
}
export default function Page() {
  return <InterSectoralFinancialFlow />;
}
