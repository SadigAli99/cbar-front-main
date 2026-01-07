import React from 'react';

import AnnouncementsWrapper from '@/components/PageSections/MediaSection/AnnouncementPage/AnnouncementsWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('announcements');
}
export default function Page() {
  return <AnnouncementsWrapper />;
}
