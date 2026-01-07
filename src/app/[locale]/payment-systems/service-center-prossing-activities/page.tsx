import React from 'react';

import ServiceProssing from '@/components/PageSections/PaymentSystemsSection/ServiceCenterProssingActivities/ServiceProssing';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('serviceCenterProssingActivities');
}
export default function Page() {
  return <ServiceProssing />;
}
