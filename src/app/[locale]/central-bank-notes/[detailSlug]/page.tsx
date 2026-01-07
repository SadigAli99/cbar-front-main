import React from 'react';

import CentralBankNotesInner from '@/components/PageSections/CentralBankNotesInner/CentralBankNotesInner';
import { getPageSeo } from '@/lib/seo';

type Params = { detailSlug: string; locale?: string };

export async function generateMetadata() {
  return await getPageSeo('test', 'Details-test');
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { detailSlug } = await params;
  return <CentralBankNotesInner slug={detailSlug} />;
}
