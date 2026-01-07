import React from 'react';
import { getLocale } from 'next-intl/server';

import { YearlyStatsInterface } from '@/components/Features/HomeComponents/YearlyStats/models';
import YearlyStats from '@/components/Features/HomeComponents/YearlyStats/YearlyStats';

const RateCorridor: React.FC<{ slug: string }> = async ({ slug }) => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL!;

  // 🔹 API fetch
  const res = await fetch(`${baseUrl}/percent-corridor/${slug}`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə ən son məlumat üçün (və ya ISR üçün revalidate istifadə edə bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch Rate Corridor data');
  }

  const data = (await res.json()) as YearlyStatsInterface;

  return <YearlyStats data={data} endPoint="percent-corridor" />;
};

export default RateCorridor;
