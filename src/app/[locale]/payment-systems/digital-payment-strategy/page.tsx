import React from 'react';

import DigitalPaymentStrategy from '@/components/PageSections/PaymentSystemsSection/DigitalPaymentStrategy/DigitalPaymentStrategy';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('digitalPaymentStrategy');
}
export default function Page() {
  return <DigitalPaymentStrategy />;
}
