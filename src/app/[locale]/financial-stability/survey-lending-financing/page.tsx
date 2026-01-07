import React from 'react';

import LendingFinancingSurvey from '@/components/PageSections/FinancialStabilitySection/LendingFinancingSurvey/LendingFinancingSurvey';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('surveyLendingFinancing');
}
export default function Page() {
  return <LendingFinancingSurvey />;
}
