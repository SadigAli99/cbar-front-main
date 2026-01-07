import React from 'react';

import RegistrationSecurities from '@/components/PageSections/MarketActorsSection/RegistrationSecurities/RegistrationSecurities';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('registrationSecurities');
}
export default function Page() {
  return <RegistrationSecurities />;
}
