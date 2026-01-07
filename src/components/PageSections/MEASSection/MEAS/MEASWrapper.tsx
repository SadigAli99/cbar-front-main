import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import MEAS from './MEAS';
import { MEASInterface } from './models';

const MEASWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/Meas/meas`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as MEASInterface;
  const { asideMenuData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <MEAS
      data={data}
      breadCrumb={asideMenuData}
      pageTitle={titleMap['measInner']}
      titleHome={titleMap['home']}
    />
  );
};

export default MEASWrapper;
