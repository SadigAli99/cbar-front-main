import React from 'react';

import ApplyCentralBank from '@/components/PageSections/ConsumerRightsSection/ApplyCentralBank/ApplyCentralBank';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('applyCentralBank');
}
export default function Page() {
  return <ApplyCentralBank />;
}
