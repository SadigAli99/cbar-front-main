import React from 'react';

import InternationalCooperationInitiatives from '@/components/PageSections/FinancialStabilitySection/InternationalCooperationInitiatives/InternationalCooperationInitiatives';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('internationalCooperationInitiatives');
}
export default function Page() {
  return <InternationalCooperationInitiatives />;
}
