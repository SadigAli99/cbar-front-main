import React from 'react';

import HistoryCurrencyWrapper from '@/components/PageSections/NationalCurrencySection/HistoryCurrency/HistoryCurrencyWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('historyCurrency');
}
export default function Page() {
  return <HistoryCurrencyWrapper />;
}
