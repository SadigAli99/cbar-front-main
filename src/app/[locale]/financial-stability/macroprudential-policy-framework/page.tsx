import React from 'react';

import Macroprudential from '@/components/PageSections/FinancialStabilitySection/Macroprudential/Macroprudential';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('macroprudentialPolicyFramework');
}
export default function Page() {
  return <Macroprudential />;
}
