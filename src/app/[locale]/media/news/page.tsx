import React from 'react';

import NewsWrapper from '@/components/PageSections/MediaSection/NewsPage/NewsWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('news');
}
export default function Page() {
  return <NewsWrapper />;
}
