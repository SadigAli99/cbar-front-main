import React from 'react';

import Documents from '@/components/PageSections/ConsumerRightsSection/Documents/Documents';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('documents');
}
export default function Page() {
  return <Documents />;
}
