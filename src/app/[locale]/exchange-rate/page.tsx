import React from 'react';

import ExchangeRateWrapper from '@/components/PageSections/ExchangeRateSection/ExchangeRateWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('test');
}
export default function Page() {
  return <ExchangeRateWrapper />;
}
