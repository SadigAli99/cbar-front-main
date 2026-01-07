import React from 'react';

import BanksPage from '@/components/PageSections/MarketActorsSection/BanksPage/BanksPage';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('marketActorsBanks');
}
export default function Page() {
  return <BanksPage />;
}
