import React from 'react';

import Nominations from '@/components/PageSections/PaymentSystemsSection/Nominations/Nominations';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('nominations');
}
export default function Page() {
  return <Nominations />;
}
