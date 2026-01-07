import React from 'react';

import DepositoryCenter from '@/components/PageSections/MarketActorsSection/DepositoryCenter/DepositoryCenter';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('depositoryCenter');
}
export default function Page() {
  return <DepositoryCenter />;
}
