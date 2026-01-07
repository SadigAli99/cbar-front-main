import React from 'react';

import InformationIssuers from '@/components/PageSections/MarketActorsSection/InformationIssuers/InformationIssuers';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('informationIssuers');
}
export default function Page() {
  return <InformationIssuers />;
}
