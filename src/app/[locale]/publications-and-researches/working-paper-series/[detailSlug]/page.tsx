import React from 'react';

import ArticleDetail from '@/components/PageSections/PublicationSection/ArticleDetail/ArticleDetail';
import { getPageSeo } from '@/lib/seo';

type Params = { locale: string; detailSlug: string };

export async function generateMetadata() {
  return await getPageSeo('test', 'Details-test');
}
export default async function Page({ params }: { params: Promise<Params> }) {
  const { detailSlug } = await params;
  return <ArticleDetail slug={detailSlug} />;
}
