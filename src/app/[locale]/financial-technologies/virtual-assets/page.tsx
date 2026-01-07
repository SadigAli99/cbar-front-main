import React from 'react';

import VirtualAssets from '@/components/PageSections/FinancialTechnologySection/VirtualAssets/VirtualAssets';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('virtualAssets');
}
export default function Page() {
  return <VirtualAssets />;
}
