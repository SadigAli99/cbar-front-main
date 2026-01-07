import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import LeaderAside from '../LeaderAside/LeaderAside';
import LeaderLinks from '../LeaderLinks/LeaderLinks';
import LeaderMain from '../LeaderMain/LeaderMain';

import { LeaderDetailInterface } from './models';

import styles from './LeaderDetail.module.scss';

const LeaderDetail = async ({ slug, category }: { slug: string; category: string }) => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  const endpoint = category === 'management-board' ? 'director' : 'manager';

  // API fetch
  const res = await fetch(`${baseUrl}/About/${endpoint}/${slug}`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch Leader detail data');
  }

  const data = (await res.json()) as LeaderDetailInterface;

  // Menyu dataları (SSR)
  const { headerLinksData } = await getHeaderData();

  const aboutModul = headerLinksData.find((item) => item.url === ROUTES.about);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: aboutModul?.url ? (
        <Link href={aboutModul.url}>{aboutModul.title}</Link>
      ) : (
        aboutModul?.title
      ),
      menu: aboutModul?.children
        ? {
            items: aboutModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    ...(aboutModul?.children
      ?.filter((item) => item.children)
      .map((item) => ({
        title: item.title,
        menu: {
          items: item.children!.map((child) => ({
            key: child.id.toString(),
            label: <Link href={child.url ?? '#'}>{child.title}</Link>,
          })),
        },
      })) ?? []),
    {
      title: data.director.fullName,
    },
  ];

  return (
    <div className={`${styles.leaderDetailContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.leaderDetail}>
        <LeaderAside
          details={data.director.details}
          image={data.director.image}
          fullName={data.director.fullName}
        />
        <LeaderMain
          fullName={data.director.fullName}
          position={data.director.position}
          contacts={data.director.contacts}
          details={data.director.details}
        />
        <LeaderLinks data={data} slug={slug} />
      </div>
    </div>
  );
};

export default LeaderDetail;
