import React from 'react';

import MonetaryPolicyDesicions from '@/components/PageSections/MonetaryPolicySection/MonetaryPolicyDesicions/MonetaryPolicyDesicions';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('monetaryPolicyDecisions');
}
export default function Page() {
  return <MonetaryPolicyDesicions />;
}
