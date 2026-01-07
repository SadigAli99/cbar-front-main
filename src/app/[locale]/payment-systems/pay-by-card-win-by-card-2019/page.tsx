import React from 'react';

import CardPay2019 from '@/components/PageSections/PaymentSystemsSection/CardPay2019/CardPay2019';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('payWithCard2019');
}
export default function Page() {
  return <CardPay2019 />;
}
