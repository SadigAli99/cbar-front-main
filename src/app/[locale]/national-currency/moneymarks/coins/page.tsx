import React from 'react';

import CommemorativeCurrency from '@/components/PageSections/NationalCurrencySection/CommemorativeCurrency/CommemorativeCurrency';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('commemorativeCurrency');
}
export default function Page() {
  return <CommemorativeCurrency />;
}
