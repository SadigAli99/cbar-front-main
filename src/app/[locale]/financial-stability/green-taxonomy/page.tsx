import React from 'react';

import GreenTaxonomy from '@/components/PageSections/FinancialStabilitySection/GreenTaxonomy/GreenTaxonomy';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('greenTaxonomy');
}
export default function Page() {
  return <GreenTaxonomy />;
}
