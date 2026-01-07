import React from 'react';

import Insurers from '@/components/PageSections/MarketActorsSection/Insurers/Insurers';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('insurers');
}
export default function Page() {
  return <Insurers />;
}
