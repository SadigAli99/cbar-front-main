import React from 'react';

import PaymentSystemOperations from '@/components/PageSections/MarketActorsSection/PaymentSystemOperations/PaymentSystemOperations';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('paymentSystemOperations');
}
export default function Page() {
  return <PaymentSystemOperations />;
}
