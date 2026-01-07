import React from 'react';

import InsuranceIntermediary from '@/components/PageSections/MarketActorsSection/InsuranceIntermediary/InsuranceIntermediary';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('insuranceIntermediaries');
}
export default function Page() {
  return <InsuranceIntermediary />;
}
