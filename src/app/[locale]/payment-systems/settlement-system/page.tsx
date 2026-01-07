import React from 'react';

import SettlementSystem from '@/components/PageSections/PaymentSystemsSection/SettlementSystem/SettlementSystem';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('realTimeSettlementSystem');
}
export default function Page() {
  return <SettlementSystem />;
}
