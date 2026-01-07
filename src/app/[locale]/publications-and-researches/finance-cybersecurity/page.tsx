import React from 'react';

import FinancialCyberSecurity from '@/components/PageSections/PublicationSection/FinancialCyberSecurity/FinancialCyberSecurity';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('financeCybersecurity');
}
export default function Page() {
  return <FinancialCyberSecurity />;
}
