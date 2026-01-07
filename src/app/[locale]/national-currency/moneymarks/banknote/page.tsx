import React from 'react';

import CommemorativeBanknote from '@/components/PageSections/NationalCurrencySection/CommemorativeBanknote/CommemorativeBanknote';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('commemorativeCurrencyPaper');
}
export default function Page() {
  return <CommemorativeBanknote />;
}
