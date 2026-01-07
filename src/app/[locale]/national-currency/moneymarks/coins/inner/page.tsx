import React from 'react';

import CommemorativeCoin from '@/components/PageSections/NationalCurrencySection/CommemorativeCoin/CommemorativeCoin';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('commemorativeCurrencyCoin');
}
export default function Page() {
  return <CommemorativeCoin />;
}
