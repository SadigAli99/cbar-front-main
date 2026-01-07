import React from 'react';

import ClearingSettlementSystem from '@/components/PageSections/PaymentSystemsSection/ClearingSettlementSystem/ClearingSettlementSystem';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('clearingSettlementSystem');
}
export default function Page() {
  return <ClearingSettlementSystem />;
}
