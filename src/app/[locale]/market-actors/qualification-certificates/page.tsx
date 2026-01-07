import React from 'react';

import QualificationCertificates from '@/components/PageSections/MarketActorsSection/QualificationCertificates/QualificationCertificates';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('qualificationCertificates');
}
export default function Page() {
  return <QualificationCertificates />;
}
