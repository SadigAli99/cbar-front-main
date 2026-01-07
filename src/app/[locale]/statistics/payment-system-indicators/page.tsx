import React from 'react';

import PaymentSystem from '@/components/PageSections/StatisticsSection/PaymentSystemIndicators/PaymentSystem';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('statisticsPaymentSystem');
}
export default function Page() {
  return <PaymentSystem />;
}
