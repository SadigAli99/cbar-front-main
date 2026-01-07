import React from 'react';

import MonetaryPolicyDirections from '@/components/PageSections/MonetaryPolicySection/MonetaryPolicyDirections/MonetaryPolicyDirections';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('monetaryPolicyDirections');
}
export default function Page() {
  return <MonetaryPolicyDirections />;
}
