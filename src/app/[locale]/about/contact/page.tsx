import React from 'react';

import Contact from '@/components/PageSections/AboutSection/ContactPage/Contact/Contact';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('contact');
}
export default function Page() {
  return <Contact />;
}
