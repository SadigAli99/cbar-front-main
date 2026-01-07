import React from 'react';

import ConsumerRights from '@/components/PageSections/ConsumerRightsSection/ConsumerRights/ConsumerRights';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('consumerRights');
}
export default function Page() {
  return <ConsumerRights />;
}
