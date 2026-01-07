import React from 'react';

import Events from '@/components/PageSections/ConsumerRightsSection/Events/Events';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('consumerEvents');
}
export default function Page() {
  return <Events />;
}
