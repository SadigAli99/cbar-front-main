import React from 'react';

import InternationalEventsWrapper from '@/components/PageSections/InternationalCooperationSection/InternationalEvents/InternationalEventsWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('internationalEvents');
}
export default function Page() {
  return <InternationalEventsWrapper />;
}
