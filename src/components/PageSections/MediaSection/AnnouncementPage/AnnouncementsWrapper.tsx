import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import Announcements from './Announcements';
import { AnnouncementsInterface } from './models';

const AnnouncementsWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/Media/announce`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as AnnouncementsInterface;

  // Menyu dataları (SSR)
  const { asideMenuData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <Announcements
      announcementData={data}
      breadCrumb={asideMenuData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['announcements']}
    />
  );
};

export default AnnouncementsWrapper;
