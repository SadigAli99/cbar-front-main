import React from 'react';

import MicrofinanceModel from '@/components/PageSections/PublicationSection/MicrofinanceModel/MicrofinanceModel';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('microFinanceStrategy');
}
export default function Page() {
  return <MicrofinanceModel />;
}
