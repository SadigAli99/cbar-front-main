import React from 'react';

import AboutPage from '@/components/PageSections/AboutSection/AboutPage/AboutPage';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('about');
}

export default function Page() {
  return <AboutPage />;
}
