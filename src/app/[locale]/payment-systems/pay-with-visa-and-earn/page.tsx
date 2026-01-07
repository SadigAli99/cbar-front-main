import React from 'react';

import VisaPay from '@/components/PageSections/PaymentSystemsSection/VisaPay/VisaPay';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('payWithVisa');
}
export default function Page() {
  return <VisaPay />;
}
