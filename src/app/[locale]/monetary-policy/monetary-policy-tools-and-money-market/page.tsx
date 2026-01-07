import React from 'react';

import MonetaryPolicyInstruments from '@/components/PageSections/MonetaryPolicySection/MonetaryPolicyInstruments/MonetaryPolicyInstruments';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('monetaryPolicyTools');
}
export default function Page() {
  return <MonetaryPolicyInstruments />;
}
