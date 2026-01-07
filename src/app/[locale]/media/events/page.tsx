import React from 'react';

import EventWrapper from '@/components/PageSections/MediaSection/EventsPage/EventWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('mediaEvent');
}
export default function Page() {
  return <EventWrapper />;
}
