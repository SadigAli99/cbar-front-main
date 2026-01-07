import React from 'react';

import MonetaryPolicyPage from '@/components/PageSections/MonetaryPolicySection/MonetaryPolicyPage/MonetaryPolicyPage';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('monetaryPolicy');
}
export default function Page() {
  return <MonetaryPolicyPage />;
}
