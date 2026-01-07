import React from 'react';

import ComplaintIndexWrapper from '@/components/PageSections/ConsumerRightsSection/ComplaintIndex/ComplaintIndexWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('complaintIndex');
}

export default function Page() {
  return <ComplaintIndexWrapper />;
}
