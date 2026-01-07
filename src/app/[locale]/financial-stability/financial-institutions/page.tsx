import React from 'react';

import FinancialInstitutions from '@/components/PageSections/FinancialStabilitySection/FinancialInstitutions/FinancialInstitutions';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('financialInstitutions');
}
export default function Page() {
  return <FinancialInstitutions />;
}
