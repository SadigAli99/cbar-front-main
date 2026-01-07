import React from 'react';

import PaymentSystems from '@/components/PageSections/PaymentSystemsSection/PaymentSystems/PaymentSystems';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('paymentSystem');
}
export default function Page() {
  return <PaymentSystems />;
}
