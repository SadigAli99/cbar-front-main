import React from 'react';

import MoneyMarket from '@/components/PageSections/MoneyMarket/MoneyMarket';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('test');
}
export default function Page() {
  return <MoneyMarket />;
}
