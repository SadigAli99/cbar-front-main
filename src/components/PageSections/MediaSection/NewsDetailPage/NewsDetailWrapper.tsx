import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import { NewsDetailInterface } from './models';
import NewsDetail from './NewsDetail';

const NewsDetailWrapper: React.FC<{ slug: string }> = async ({ slug }) => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;
  // API fetch
  const res = await fetch(`${baseUrl}/Media/news-detail/${slug}`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch Leader detail data');
  }

  const data = (await res.json()) as NewsDetailInterface;
  const { asideMenuData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <NewsDetail
      detailData={data}
      breadCrumb={asideMenuData}
      titleHome={titleMap['home']}
      titleNews={titleMap['news']}
    />
  );
};

export default NewsDetailWrapper;
