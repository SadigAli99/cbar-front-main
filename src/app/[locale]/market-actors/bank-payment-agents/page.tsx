import React from 'react';

import BankPaymentAgents from '@/components/PageSections/MarketActorsSection/BankPaymentAgents/BankPaymentAgents';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('bankPaymentAgents');
}
export default function Page() {
  return <BankPaymentAgents />;
}
