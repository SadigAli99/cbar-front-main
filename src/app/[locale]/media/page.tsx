import React from 'react';

import MediaPage from '@/components/PageSections/MediaSection/MediaPage/MediaPage';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('media');
}
export default function Page() {
  return <MediaPage />;
}
