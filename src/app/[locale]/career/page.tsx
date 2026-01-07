import React from 'react';

import CareerPage from '@/components/PageSections/CareerSection/CareerPage/CareerPage';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('careerCentralBank');
}
export default function Page() {
  return <CareerPage />;
}
