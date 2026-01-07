import React from 'react';

import GovernmentPrograms from '@/components/PageSections/PaymentSystemsSection/GovernmentPrograms/GovernmentPrograms';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('governmentPrograms');
}
export default function Page() {
  return <GovernmentPrograms />;
}
