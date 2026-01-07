import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import { GeneralLegalActInnerInterface } from '@/components/Features/LegalActsComponents/GeneralLegalActsInner/models';
import MethodologicalDocuments from '@/components/PageSections/LegalActsSection/MethodologicalDocuments/MethodologicalDocuments';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('legalActsMethodologicaldocuments');
}
export default async function Page() {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/LegalAct/methodology`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as GeneralLegalActInnerInterface;
  const { navbarLinksData } = await getHeaderData();
  const legalActModul = navbarLinksData.find((item) => item.url === ROUTES.legalActs);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: legalActModul?.url ? (
        <Link href={legalActModul.url}>{legalActModul.title}</Link>
      ) : (
        legalActModul?.title
      ),
      menu: legalActModul?.children
        ? {
            items: legalActModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['legalActsMethodologicaldocuments'],
    },
  ];
  return (
    <MethodologicalDocuments
      dataInner={data}
      breadcrumbItems={breadcrumbItems}
      title={titleMap['legalActsMethodologicaldocuments']}
    />
  );
}
