import React from 'react';

import DigitalPaymentsInfoGraphicWrapper from '@/components/PageSections/PaymentSystemsSection/DigitalPaymentsInfoGraphic/DigitalPaymentsInfoGraphicWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('digitalPaymentsInfographic');
}
export default function Page() {
  return <DigitalPaymentsInfoGraphicWrapper />;
}
