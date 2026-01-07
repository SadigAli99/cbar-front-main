import React from 'react';

import InterbankCardCenter from '@/components/PageSections/PaymentSystemsSection/InterbankCardCenter/InterbankCardCenter';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('interbankCardCenter');
}
export default function Page() {
  return <InterbankCardCenter />;
}
