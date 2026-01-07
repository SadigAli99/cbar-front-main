import React from 'react';

import FaqWrapper from '@/components/PageSections/FaqSection/Faq/FaqWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('faq');
}
export default function Page() {
  return <FaqWrapper />;
}
