import React from 'react';

import EventsWrapper from '@/components/PageSections/FinancialLiteracySection/Events/EventsWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('financialLiteracyEvents');
}
export default function Page() {
  return <EventsWrapper />;
}
