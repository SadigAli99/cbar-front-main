import React from 'react';

import LicensingProcesses from '@/components/PageSections/MarketActorsSection/LicensingProcesses/LicensingProcesses';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('licensingProcesses');
}
export default function Page() {
  return <LicensingProcesses />;
}
