import React from 'react';

import OversightPaymentInstruments from '@/components/PageSections/PaymentSystemsSection/OversightPaymentInstruments/OversightPaymentInstruments';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('oversightPaymentInstruments');
}
export default function Page() {
  return <OversightPaymentInstruments />;
}
