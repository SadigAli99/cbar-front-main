import React from 'react';

import OperatorBanksWrapper from '@/components/PageSections/MarketActorsSection/OperatorBanks/OperatorBanksWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('operatorBanks');
}
export default function Page() {
  return <OperatorBanksWrapper />;
}
