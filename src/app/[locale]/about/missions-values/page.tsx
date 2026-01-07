import React from 'react';

import MissionsValuesPage from '@/components/PageSections/AboutSection/MissionsValuesPage/MissionsValues/MissionsValuesPage';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('missionValues');
}
export default function Page() {
  return <MissionsValuesPage />;
}
