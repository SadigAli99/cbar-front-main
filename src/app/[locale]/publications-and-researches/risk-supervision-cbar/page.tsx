import React from 'react';

import SupervisionConcept from '@/components/PageSections/PublicationSection/SupervisionConcept/SupervisionConcept';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('riskBasedSupervisionCbar');
}
export default function Page() {
  return <SupervisionConcept />;
}
