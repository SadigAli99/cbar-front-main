import React from 'react';

import ClearingHouse from '@/components/PageSections/MarketActorsSection/ClearingHouse/ClearingHouse';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('clearingHouse');
}
export default function Page() {
  return <ClearingHouse />;
}
