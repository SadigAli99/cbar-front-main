import React from 'react';

import AniPaymentSystem from '@/components/PageSections/PaymentSystemsSection/AniPaymentSystem/AniPaymentSystem';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('aniPaymentSystem');
}
export default function Page() {
  return <AniPaymentSystem />;
}
