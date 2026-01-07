import React from 'react';

import CommemorativeBanknoteDetailWrapper from '@/components/PageSections/NationalCurrencySection/CommemorativeBanknoteDetail/CommemorativeBanknoteDetailWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('test', 'Details-test');
}

export default function Page() {
  return <CommemorativeBanknoteDetailWrapper />;
}
