import React from 'react';

import OrganizationalStructurePage from '@/components/PageSections/AboutSection/OrganizationalStructurePage/OrganizationalStructurePage';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('organizationalStructure');
}
export default function Page() {
  return <OrganizationalStructurePage />;
}
