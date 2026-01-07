import React from 'react';

import EconometicModels from '@/components/PageSections/PublicationSection/EconometicModels/EconometicModels';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('econometricModels');
}
export default function Page() {
  return <EconometicModels />;
}
