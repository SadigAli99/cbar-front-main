import React from 'react';

import OfficialCurrencyReserves from '@/components/PageSections/OfficialCurrencyReserves/OfficialCurrencyReserves';
import { getPageSeo } from '@/lib/seo';

type Params = { detailSlug: string; locale?: string };
export async function generateMetadata() {
  return await getPageSeo('test', 'Details-test');
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { detailSlug } = await params;
  return <OfficialCurrencyReserves slug={detailSlug} />;
}
