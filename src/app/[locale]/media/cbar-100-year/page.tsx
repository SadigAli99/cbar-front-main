import React from 'react';

import PresidentDecree from '@/components/PageSections/MediaSection/PresidentDecree/PresidentDecree';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('decree');
}
export default function Page() {
  return <PresidentDecree />;
}
