import React from 'react';
import { getLocale } from 'next-intl/server';

import { OtherInfoItem } from '../OtherInformationItem/models';

import OtherInformation from './OtherInformation';

const OtherInformationWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // 🔹 API fetch
  const res = await fetch(`${baseUrl}/OtherInfos`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch Other Information data');
  }

  const otherInfoData = (await res.json()) as OtherInfoItem[];

  return <OtherInformation data={otherInfoData} />;
};

export default OtherInformationWrapper;
