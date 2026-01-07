import React from 'react';

import CardPay2020 from '@/components/PageSections/PaymentSystemsSection/CardPay2020/CardPay2020';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('payWithCard2020');
}
export default function Page() {
  return <CardPay2020 />;
}
