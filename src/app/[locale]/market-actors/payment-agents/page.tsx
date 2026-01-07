import React from 'react';

import PaymentAgents from '@/components/PageSections/MarketActorsSection/PaymentAgents/PaymentAgents';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('paymentAgents');
}
export default function Page() {
  return <PaymentAgents />;
}
