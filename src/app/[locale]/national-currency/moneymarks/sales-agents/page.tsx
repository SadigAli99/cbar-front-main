import React from 'react';

import CommemorativeSaleAgents from '@/components/PageSections/NationalCurrencySection/CommemorativeSaleAgents/CommemorativeSaleAgents';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('commemorativeSalesAgents');
}
export default function Page() {
  return <CommemorativeSaleAgents />;
}
