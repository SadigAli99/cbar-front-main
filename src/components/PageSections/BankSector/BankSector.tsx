import React from 'react';
import { getLocale } from 'next-intl/server';

import { YearlyStatsInterface } from '@/components/Features/HomeComponents/YearlyStats/models';
import YearlyStats from '@/components/Features/HomeComponents/YearlyStats/YearlyStats';

const BankSector: React.FC<{ slug: string }> = async ({ slug }) => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL!;

  // 🔹 API fetch
  const res = await fetch(`${baseUrl}/bank-sector/${slug}`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch Bank Sector data');
  }

  const data = (await res.json()) as YearlyStatsInterface;

  return <YearlyStats data={data} endPoint="bank-sector" />;
};

export default BankSector;
