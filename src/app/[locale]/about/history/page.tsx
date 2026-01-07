import React from 'react';

import HistoryPage from '@/components/PageSections/AboutSection/HistoryPage/HistoryPage';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('history');
}
export default function Page() {
  return <HistoryPage />;
}
