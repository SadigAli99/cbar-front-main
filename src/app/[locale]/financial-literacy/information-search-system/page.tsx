import React from 'react';

import FinancialInfoSearchSystem from '@/components/PageSections/FinancialLiteracySection/FinancialInfoSearchSystem/FinancialInfoSearchSystem';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('financialInfoSearchSystem');
}
export default function Page() {
  return <FinancialInfoSearchSystem />;
}
