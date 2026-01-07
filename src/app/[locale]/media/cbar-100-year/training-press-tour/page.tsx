import React from 'react';

import TrainingForJournalist from '@/components/PageSections/MediaSection/TrainingForJournalist/TrainingForJournalist';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('trainingPress');
}
export default function Page() {
  return <TrainingForJournalist />;
}
