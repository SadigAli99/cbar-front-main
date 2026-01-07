import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import ChairmanCard from '../ChairmanCard/ChairmanCard';
import ViceChairmenList from '../ViceChairmenList/ViceChairmenList';

import { ManagementBoardProps } from './models';

import styles from './ManagementBoard.module.scss';

const ManagementBoard = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // 🔹 API fetch
  const res = await fetch(`${baseUrl}/About/directors`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch Management Board data');
  }

  const data = (await res.json()) as ManagementBoardProps;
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
      title: titleMap['managementBoard'],
    },
  ];

  return (
    <div className={`${styles.managementBoardContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.managementBoardHead}>
        <h1 className={styles.title}>{titleMap['managementBoard']}</h1>
      </div>

      <div className={styles.managementBoards}>
        <ChairmanCard chairman={data.chairmans} />
        <ViceChairmenList chairmanVices={data.viceChairmans} />
      </div>
    </div>
  );
};

export default ManagementBoard;
