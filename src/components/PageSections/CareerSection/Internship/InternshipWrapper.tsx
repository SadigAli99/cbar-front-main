import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import Internship from './Internship';
import { InternshipInterface } from './models';

const InternshipWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  const res = await fetch(`${baseUrl}/Career/internship`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-cache',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as InternshipInterface;
  const titleMap = await buildTitleMap();
  // Menyu dataları (SSR)
  const { asideMenuData } = await getHeaderData();
  return (
    <Internship
      data={data}
      breadCrumb={asideMenuData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['internshipPrograms']}
    />
  );
};

export default InternshipWrapper;
