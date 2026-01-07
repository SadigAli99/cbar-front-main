import React from 'react';

import ModuleInner from '@/components/PageSections/PaymentSystemsSection/ModuleInner/ModuleInner';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('test', 'Details-test');
}

export default function Page() {
  return <ModuleInner />;
}
