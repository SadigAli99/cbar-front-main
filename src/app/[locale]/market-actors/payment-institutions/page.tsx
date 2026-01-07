import React from 'react';

import PaymentInstitutions from '@/components/PageSections/MarketActorsSection/PaymentInstitutions/PaymentInstitutions';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('paymentInstitutions');
}
export default function Page() {
  return <PaymentInstitutions />;
}
