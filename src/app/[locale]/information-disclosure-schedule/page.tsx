import React from 'react';

import InfoDisclosureScheduleWrapper from '@/components/PageSections/InfoDisclosureSchedule/InfoDisclosureScheduleWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('infoSchedule');
}
export default function Page() {
  return <InfoDisclosureScheduleWrapper />;
}
