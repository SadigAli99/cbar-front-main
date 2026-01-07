import React from 'react';

import CommemorativeCoinDetailWrapper from '@/components/PageSections/NationalCurrencySection/CommemorativeCoinDetail/CommemorativeCoinDetailWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('test', 'Details-test');
}

export default function Page() {
  return <CommemorativeCoinDetailWrapper />;
}
