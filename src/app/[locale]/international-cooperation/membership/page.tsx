import React from 'react';

import MembershipWrapper from '@/components/PageSections/InternationalCooperationSection/Membership/MembershipWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('internationalMembership');
}
export default function Page() {
  return <MembershipWrapper />;
}
