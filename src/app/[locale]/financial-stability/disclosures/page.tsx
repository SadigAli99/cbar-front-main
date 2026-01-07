import React from 'react';

import Disclosures from '@/components/PageSections/FinancialStabilitySection/Disclosures/Disclosures';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('disclosures');
}
export default function Page() {
  return <Disclosures />;
}
