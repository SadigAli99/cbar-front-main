import React from 'react';

import LegalBasisPaymentSystem from '@/components/PageSections/PaymentSystemsSection/LegalBasisPaymentSystem/LegalBasisPaymentSystem';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('legalBasisPaymentSystem');
}
export default function Page() {
  return <LegalBasisPaymentSystem />;
}
