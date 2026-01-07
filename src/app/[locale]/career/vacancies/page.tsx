import React from 'react';

import VacancyWrapper from '@/components/PageSections/CareerSection/Vacancy/VacancyWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('vacancies');
}
export default function Page() {
  return <VacancyWrapper />;
}
