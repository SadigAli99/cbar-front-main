import React from 'react';

import MEASWrapper from '@/components/PageSections/MEASSection/MEAS/MEASWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('measInner');
}
export default function Page() {
  return <MEASWrapper />;
}
