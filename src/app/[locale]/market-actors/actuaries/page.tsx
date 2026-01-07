import React from 'react';

import Actuaries from '@/components/PageSections/MarketActorsSection/Actuaries/Actuaries';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('actuaries');
}
export default function Page() {
  return <Actuaries />;
}
