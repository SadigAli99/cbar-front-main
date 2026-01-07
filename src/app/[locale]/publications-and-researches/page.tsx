import React from 'react';

import PublicationPage from '@/components/PageSections/PublicationSection/PublicationPage/PublicationPage';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('publicationsResearches');
}
export default function Page() {
  return <PublicationPage />;
}
