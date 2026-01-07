import React from 'react';

import CBAR100PhotosWrapper from '@/components/PageSections/MediaSection/CBAR100Photos/CBAR100PhotosWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('cbar100Photos');
}
export default function Page() {
  return <CBAR100PhotosWrapper />;
}
