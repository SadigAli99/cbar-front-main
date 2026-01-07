import React from 'react';

import BoktPage from '@/components/PageSections/MarketActorsSection/BoktPage/BoktPage';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('marketActorsBokt');
}
export default function Page() {
  return <BoktPage />;
}
