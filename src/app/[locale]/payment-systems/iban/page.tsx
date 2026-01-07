import React from 'react';

import Iban from '@/components/PageSections/PaymentSystemsSection/Iban/Iban';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('iban');
}
export default function Page() {
  return <Iban />;
}
