import React from 'react';

import FormerChairmanPage from '@/components/PageSections/AboutSection/FormerChairmanPage/FormerChairmanPage';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('formerChairmen');
}
export default function Page() {
  return <FormerChairmanPage />;
}
