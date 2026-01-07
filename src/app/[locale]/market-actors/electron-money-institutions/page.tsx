import React from 'react';

import ElectronMoneyInstitutions from '@/components/PageSections/MarketActorsSection/ElectronMoneyInstitutions/ElectronMoneyInstitutions';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('electronMoneyInstitutions');
}
export default function Page() {
  return <ElectronMoneyInstitutions />;
}
