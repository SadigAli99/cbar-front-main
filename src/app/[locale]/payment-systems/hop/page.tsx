import React from 'react';

import HOP from '@/components/PageSections/PaymentSystemsSection/HOP/HOP';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('hop');
}
export default function Page() {
  return <HOP />;
}
