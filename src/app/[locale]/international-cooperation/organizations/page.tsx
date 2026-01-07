import React from 'react';

import WithOrganizations from '@/components/PageSections/InternationalCooperationSection/WithOrganizations/WithOrganizations';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('internationalOrganizations');
}
export default function Page() {
  return <WithOrganizations />;
}
