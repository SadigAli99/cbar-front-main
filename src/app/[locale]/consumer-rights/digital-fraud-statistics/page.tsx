import React from 'react';

import DigitalFraudStatistics from '@/components/PageSections/ConsumerRightsSection/DigitalFraudStatistics/DigitalFraudStatistics';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('digitalFraudStatistics');
}
export default function Page() {
  return <DigitalFraudStatistics />;
}
