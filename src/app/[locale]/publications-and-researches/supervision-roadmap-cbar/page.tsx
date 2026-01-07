import React from 'react';

import RoadmapControlTechnologies from '@/components/PageSections/PublicationSection/RoadmapControlTechnologies/RoadmapControlTechnologies';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('supervisionRoadmapCbar');
}
export default function Page() {
  return <RoadmapControlTechnologies />;
}
