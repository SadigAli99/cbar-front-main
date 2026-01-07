import React from 'react';

import DigitalPaymentsOverview from '@/components/PageSections/PaymentSystemsSection/DigitalPaymentsOverview/DigitalPaymentsOverview';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('digitalPaymentsOverview');
}
export default function Page() {
  return <DigitalPaymentsOverview />;
}
