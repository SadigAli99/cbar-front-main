import React from 'react';

import CBAR105Event from '@/components/PageSections/MediaSection/CBAR105Event/CBAR105Event';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('cbar105Event');
}
export default function Page() {
  return <CBAR105Event />;
}
