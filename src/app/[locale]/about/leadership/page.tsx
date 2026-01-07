import React from 'react';

import Leadership from '@/components/PageSections/AboutSection/LeadershipPage/Leadership';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('leadership');
}
export default function Page() {
  return <Leadership />;
}
