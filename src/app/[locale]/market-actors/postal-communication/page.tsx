import React from 'react';

import PostalCommunication from '@/components/PageSections/MarketActorsSection/PostalCommunication/PostalCommunication';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('postalCommunication');
}
export default function Page() {
  return <PostalCommunication />;
}
