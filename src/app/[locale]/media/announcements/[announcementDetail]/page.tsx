import React from 'react';

import AnnounceDetail from '@/components/PageSections/MediaSection/AnnounceDetailPage/AnnounceDetail';
import { getPageSeo } from '@/lib/seo';

type Params = { locale: string; announcementDetail: string };

export async function generateMetadata() {
  return await getPageSeo('test', 'Details-test');
}
export default async function Page({ params }: { params: Promise<Params> }) {
  const { announcementDetail } = await params;
  return <AnnounceDetail slug={announcementDetail} />;
}
