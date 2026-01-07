import React from 'react';

import OversightSystemicallyBanks from '@/components/PageSections/PaymentSystemsSection/OversightSystemicallyBanks/OversightSystemicallyBanks';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('oversightSystemicallyBanks');
}
export default function Page() {
  return <OversightSystemicallyBanks />;
}
