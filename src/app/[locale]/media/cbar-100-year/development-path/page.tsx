import React from 'react';

import DevelopmentArticle from '@/components/PageSections/MediaSection/DevelopmentArticle/DevelopmentArticle';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('developmentPath');
}
export default function Page() {
  return <DevelopmentArticle />;
}
