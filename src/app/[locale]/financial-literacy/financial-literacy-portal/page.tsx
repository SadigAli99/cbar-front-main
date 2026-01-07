import React from 'react';

import FinancialLiteracyPortal from '@/components/PageSections/FinancialLiteracySection/FinancialLiteracyPortal/FinancialLiteracyPortal';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('financialLiteracyPortal');
}
export default function Page() {
  return <FinancialLiteracyPortal />;
}
