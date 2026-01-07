import React from 'react';

import WithCentralBanksWrapper from '@/components/PageSections/InternationalCooperationSection/WithCentralBanks/WithCentralBanksWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('internationalCentralBanks');
}
export default function Page() {
  return <WithCentralBanksWrapper />;
}
