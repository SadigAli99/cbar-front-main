import React from 'react';

import InternationalCooperation from '@/components/PageSections/InternationalCooperationSection/InternationalCooperation/InternationalCooperation';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('internationalCooperation');
}
export default function Page() {
  return <InternationalCooperation />;
}
