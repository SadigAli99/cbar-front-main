import React from 'react';

import Iso from '@/components/PageSections/PaymentSystemsSection/Iso/Iso';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('iso20022');
}
export default function Page() {
  return <Iso />;
}
