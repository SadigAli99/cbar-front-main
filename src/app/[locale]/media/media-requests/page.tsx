import React from 'react';

import MediaRequest from '@/components/PageSections/MediaSection/MediaRequestPage/MediaRequest';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('mediaRequests');
}
export default function Page() {
  return <MediaRequest />;
}
