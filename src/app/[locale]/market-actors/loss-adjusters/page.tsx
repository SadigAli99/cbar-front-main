import React from 'react';

import LossAdjusters from '@/components/PageSections/MarketActorsSection/LossAdjusters/LossAdjusters';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('lossAdjusters');
}
export default function Page() {
  return <LossAdjusters />;
}
