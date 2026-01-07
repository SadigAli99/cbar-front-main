import React from 'react';

import YieldCurveWrapper from '@/components/PageSections/YieldCurveSection/YieldCurveWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('test');
}
export default function Page() {
  return <YieldCurveWrapper />;
}
