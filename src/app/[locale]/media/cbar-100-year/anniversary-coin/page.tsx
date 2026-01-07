import React from 'react';

import AnniversaryCoin from '@/components/PageSections/MediaSection/AnniversaryCoin/AnniversaryCoin';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('anniversaryCurrency');
}
export default function Page() {
  return <AnniversaryCoin />;
}
