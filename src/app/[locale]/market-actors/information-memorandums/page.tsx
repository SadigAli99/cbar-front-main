import React from 'react';

import InformationMemorandums from '@/components/PageSections/MarketActorsSection/InformationMemorandums/InformationMemorandums';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('informationMemorandums');
}
export default function Page() {
  return <InformationMemorandums />;
}
