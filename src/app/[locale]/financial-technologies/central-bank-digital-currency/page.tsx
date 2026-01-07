import React from 'react';

import DigitalCurrency from '@/components/PageSections/FinancialTechnologySection/DigitalCurrency/DigitalCurrency';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('digitalCurrency');
}
export default function Page() {
  return <DigitalCurrency />;
}
