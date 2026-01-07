import React from 'react';

import AnniversaryStamp from '@/components/PageSections/MediaSection/AnniversaryStamp/AnniversaryStamp';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('anniversaryStamp');
}
export default function Page() {
  return <AnniversaryStamp />;
}
