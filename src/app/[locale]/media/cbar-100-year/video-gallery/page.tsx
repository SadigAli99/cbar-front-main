import React from 'react';

import CBAR100Videos from '@/components/PageSections/MediaSection/CBAR100Videos/CBAR100Videos';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('cbar100Videos');
}
export default function Page() {
  return <CBAR100Videos />;
}
