import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import InterviewsSpeech from './InterviewsSpeech';
import { InterviewsSpeechInterface } from './models';

const InterviewsSpeechWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;
  // API fetch
  const res = await fetch(`${baseUrl}/Media/interview`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch Leader detail data');
  }

  const data = (await res.json()) as InterviewsSpeechInterface;
  const { asideMenuData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <InterviewsSpeech
      interviews={data}
      breadCrumb={asideMenuData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['interviewsSpeeches']}
    />
  );
};

export default InterviewsSpeechWrapper;
