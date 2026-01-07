import React from 'react';

import FinancialLiteracy from '@/components/PageSections/FinancialLiteracySection/FinancialLiteracy/FinancialLiteracy';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('genInforFinancialLiteracy');
}
export default function Page() {
  return <FinancialLiteracy />;
}
