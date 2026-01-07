import React from 'react';

import AboutMEAS from '@/components/PageSections/MEASSection/AboutMEAS/AboutMEAS';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('aboutMeas');
}
export default function Page() {
  return <AboutMEAS />;
}
