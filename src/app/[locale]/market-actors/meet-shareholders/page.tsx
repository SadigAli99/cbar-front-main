import React from 'react';

import MeetShareholders from '@/components/PageSections/MarketActorsSection/MeetShareholders/MeetShareholders';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('meetShareholders');
}
export default function Page() {
  return <MeetShareholders />;
}
