import React from 'react';

import NakhchivanWrapper from '@/components/PageSections/NakhchivanSection/NakhchivanWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('nakhcivanArOffice');
}
export default function Page() {
  return <NakhchivanWrapper />;
}
