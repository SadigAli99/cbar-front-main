import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import AnnualReport from './AnnualReport';
import { AnnualReportInterface } from './models';

const AnnualReportWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  const res = await fetch(`${baseUrl}/Publication/annual-report`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-cache',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as AnnualReportInterface;

  // Menyu dataları (SSR)
  const { headerLinksData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <AnnualReport
      data={data}
      breadCrumb={headerLinksData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['annualReports']}
    />
  );
};

export default AnnualReportWrapper;
