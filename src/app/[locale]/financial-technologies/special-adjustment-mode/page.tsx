import React from 'react';

import EditingMode from '@/components/PageSections/FinancialTechnologySection/EditingMode/EditingMode';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('specialRegulatoryRegime');
}
export default function Page() {
  return <EditingMode />;
}
