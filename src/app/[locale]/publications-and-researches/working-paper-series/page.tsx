import React from 'react';

import WorkingPaper from '@/components/PageSections/PublicationSection/WorkingPaper/WorkingPaper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('workingPaperSeries');
}
export default function Page() {
  return <WorkingPaper />;
}
