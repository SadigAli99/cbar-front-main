import React from 'react';

import SearchPage from '@/components/PageSections/SearchPage/SearchPage';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('test', 'Details-test');
}
export default function Page() {
  return <SearchPage />;
}
