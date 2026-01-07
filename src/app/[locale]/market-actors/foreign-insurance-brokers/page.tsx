import React from 'react';

import ForeignInsuranceBrokers from '@/components/PageSections/MarketActorsSection/ForeignInsuranceBrokers/ForeignInsuranceBrokers';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('foreignInsuranceBrokers');
}
export default function Page() {
  return <ForeignInsuranceBrokers />;
}
