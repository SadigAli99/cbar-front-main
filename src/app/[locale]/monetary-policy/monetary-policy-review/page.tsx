import React from 'react';

import MonetaryPolicyReview from '@/components/PageSections/MonetaryPolicySection/MonetaryPolicyReview/MonetaryPolicyReview';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('monetaryPolicyReview');
}
export default function Page() {
  return <MonetaryPolicyReview />;
}
