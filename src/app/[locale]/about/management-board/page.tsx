import React from 'react';

import ManagementBoard from '@/components/PageSections/AboutSection/ManagementBoardPage/ManagementBoard/ManagementBoard';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('managementBoard');
}
export default function Page() {
  return <ManagementBoard />;
}
