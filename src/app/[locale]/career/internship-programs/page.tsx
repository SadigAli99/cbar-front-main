import React from 'react';

import InternshipWrapper from '@/components/PageSections/CareerSection/Internship/InternshipWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('internshipPrograms');
}
export default function Page() {
  return <InternshipWrapper />;
}
