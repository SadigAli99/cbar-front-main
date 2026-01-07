import React from 'react';

import BanksServicesInvestment from '@/components/PageSections/MarketActorsSection/BanksServicesInvestment/BanksServicesInvestment';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('banksServicesInvestment');
}
export default function Page() {
  return <BanksServicesInvestment />;
}
