import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import Membership from './Membership';
import { MembershipInterface } from './models';

const MembershipWrapper = async () => {
  const { asideMenuData } = await getHeaderData();
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/InternationalCooperation/membership`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as MembershipInterface;
  const titleMap = await buildTitleMap();
  return (
    <Membership
      initialData={data}
      breadCrumb={asideMenuData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['internationalMembership']}
    />
  );
};

export default MembershipWrapper;
