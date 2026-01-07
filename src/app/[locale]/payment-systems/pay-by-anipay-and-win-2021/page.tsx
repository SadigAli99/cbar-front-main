import React from 'react';

import AniPay2021 from '@/components/PageSections/PaymentSystemsSection/AniPay2021/AniPay2021';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('payWithAniPay2021');
}
export default function Page() {
  return <AniPay2021 />;
}
