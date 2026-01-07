import React from 'react';

import Participants from '@/components/PageSections/PaymentSystemsSection/Participants/Participants';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('participants');
}
export default function Page() {
  return <Participants />;
}
