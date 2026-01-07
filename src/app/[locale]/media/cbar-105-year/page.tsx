import React from 'react';

import CBAR105 from '@/components/PageSections/MediaSection/CBAR105/CBAR105';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('cbar105Inner');
}
export default function Page() {
  return <CBAR105 />;
}
