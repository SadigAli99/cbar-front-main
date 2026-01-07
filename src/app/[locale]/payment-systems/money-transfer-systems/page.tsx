import React from 'react';

import MoneyTransferSystems from '@/components/PageSections/PaymentSystemsSection/MoneyTransferSystems/MoneyTransferSystems';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('moneyTransferSystems');
}
export default function Page() {
  return <MoneyTransferSystems />;
}
