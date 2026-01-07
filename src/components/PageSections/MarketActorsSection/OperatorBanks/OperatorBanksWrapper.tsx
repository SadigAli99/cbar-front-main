import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import { OperatorBanksInterface } from './models';
import OperatorBanks from './OperatorBanks';

const OperatorBanksWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // 🔹 API fetch
  const res = await fetch(`${baseUrl}/MarketParticipant/operator-bank`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch Operator Banks data');
  }

  const data = (await res.json()) as OperatorBanksInterface;
  const { navbarLinksData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <OperatorBanks
      data={data}
      breadCrumb={navbarLinksData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['operatorBanks']}
    />
  );
};

export default OperatorBanksWrapper;
