import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import MissionValueItem from '../MissionValueItem/MissionValueItem';

import { MissionsValuesInterface } from './models';

import styles from './MissionsValuesPage.module.scss';

const MissionsValuesPage = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // 🔹 API-dən fetch ilə data götürürük
  const res = await fetch(`${baseUrl}/About/mission-values`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch Missions & Values data');
  }

  const data = (await res.json()) as MissionsValuesInterface;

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
    {
      title: titleMap['missionValues'], // API-dən gələn başlıq
    },
  ];
  return (
    <div className={`${styles.missionsContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />

      <div className={styles.missionsHead}>
        <h1 className={styles.title}>{titleMap['missionValues']}</h1>
        <Print />
      </div>
      <div className={`${styles.missionsMain} print-area`}>
        <div className={styles.missionsContent}>
          <h2>{data.missionCaption.title}</h2>
          <p>{data.missionCaption.text}</p>
        </div>

        <div className={styles.missionsBoxes}>
          {data.missions &&
            data.missions.map((mission) => <MissionValueItem data={mission} key={mission.id} />)}
        </div>
      </div>
    </div>
  );
};

export default MissionsValuesPage;
