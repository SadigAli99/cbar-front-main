import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import LeaderCard from '@/components/Features/AboutComponents/LeaderCard/LeaderCard';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import type { LeadershipInterface } from './models';

import styles from './Leadership.module.scss';

const Leadership: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  const res = await fetch(`${baseUrl}/About/managers`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch Leadership data');
  }

  const data = (await res.json()) as LeadershipInterface;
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
      title: titleMap['leadership'],
    },
  ];
  return (
    <div className={`${styles.leadershipContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.leadershipHead}>
        <h1 className={styles.title}>{titleMap['leadership']}</h1>
      </div>

      <div className={styles.leaderships}>
        {data.managers.map((leader) => (
          <LeaderCard key={leader.id} data={leader} basePath="leadership" />
        ))}
      </div>
    </div>
  );
};

export default Leadership;
