import React from 'react';

import EquityFundManager from '@/components/PageSections/MarketActorsSection/EquityFundManager/EquityFundManager';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('equityFundManager');
}
export default function Page() {
  return <EquityFundManager />;
}
