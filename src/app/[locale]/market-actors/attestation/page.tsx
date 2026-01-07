import React from 'react';

import Attestation from '@/components/PageSections/MarketActorsSection/Attestation/Attestation';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('attestation');
}
export default function Page() {
  return <Attestation />;
}
