import React from 'react';

import Sitemap from '@/components/PageSections/SitemapSection/Sitemap';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('siteMap');
}
export default function Page() {
  return <Sitemap />;
}
