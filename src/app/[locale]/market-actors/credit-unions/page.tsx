import React from 'react';

import CreditUnions from '@/components/PageSections/MarketActorsSection/CreditUnions/CreditUnions';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('creditUnions');
}
export default function Page() {
  return <CreditUnions />;
}
