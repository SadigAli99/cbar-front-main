import React from 'react';

import ReglamentsTariffs from '@/components/PageSections/PaymentSystemsSection/ReglamentsTariffs/ReglamentsTariffs';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('reglamentsTariffs');
}
export default function Page() {
  return <ReglamentsTariffs />;
}
