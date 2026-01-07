import React from 'react';

import OpenBanking from '@/components/PageSections/FinancialTechnologySection/OpenBanking/OpenBanking';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('openBanking');
}
export default function Page() {
  return <OpenBanking />;
}
