import React from 'react';

import NewsDetailWrapper from '@/components/PageSections/MediaSection/NewsDetailPage/NewsDetailWrapper';
import { getPageSeo } from '@/lib/seo';

type Params = { locale: string; newsDetail: string };
export async function generateMetadata() {
  return await getPageSeo('test', 'Details-test');
}
export default async function Page({ params }: { params: Promise<Params> }) {
  const { newsDetail } = await params;
  return <NewsDetailWrapper slug={newsDetail} />;
}
