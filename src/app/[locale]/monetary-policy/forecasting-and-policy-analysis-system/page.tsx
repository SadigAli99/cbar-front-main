import React from 'react';

import ForecastingPolicy from '@/components/PageSections/MonetaryPolicySection/ForecastingPolicy/ForecastingPolicy';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('forecastingPolicyAnalysisSystem');
}
export default function Page() {
  return <ForecastingPolicy />;
}
