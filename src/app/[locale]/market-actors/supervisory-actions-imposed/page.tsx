import React from 'react';

import SupervisoryActionsWrapper from '@/components/PageSections/MarketActorsSection/SupervisoryActions/SupervisoryActionsWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('supervisoryActionsImposed');
}
export default function Page() {
  return <SupervisoryActionsWrapper />;
}
