import React from 'react';

import Newsletter from '@/components/PageSections/ConsumerRightsSection/Newsletter/Newsletter';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('newsletter');
}
export default function Page() {
  return <Newsletter />;
}
