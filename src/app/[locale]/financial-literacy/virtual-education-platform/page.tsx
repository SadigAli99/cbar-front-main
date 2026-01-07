import React from 'react';

import VirtualEducationPlatform from '@/components/PageSections/FinancialLiteracySection/VirtualEducationPlatform/VirtualEducationPlatform';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('virtualEducationPlatform');
}
export default function Page() {
  return <VirtualEducationPlatform />;
}
