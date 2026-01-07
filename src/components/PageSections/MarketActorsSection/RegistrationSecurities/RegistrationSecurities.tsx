import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import GeneralWrapper from '@/components/Features/HomeComponents/GeneralWrapper/GeneralWrapper';
import { GeneralMarketActors } from '@/components/Features/HomeComponents/GeneralWrapper/models';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import styles from '../GeneralMarketActors.module.scss';

const RegistrationSecurities = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // 🔹 API fetch
  const res = await fetch(`${baseUrl}/MarketParticipant/registration-security`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch Registration Securities data');
  }

  const data = (await res.json()) as GeneralMarketActors;

  const { navbarLinksData } = await getHeaderData();

  const marketActorsModul = navbarLinksData.find((item) => item.url === ROUTES.marketActorsBanks);
  const subMenu = marketActorsModul?.children?.find(
    (item) => item.url === ROUTES.registrationSecurities,
  );
  const subMenu2 = subMenu?.children?.find((item) => item.url === ROUTES.registrationSecurities);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: marketActorsModul?.url ? (
        <Link href={marketActorsModul.url}>{marketActorsModul.title}</Link>
      ) : (
        marketActorsModul?.title
      ),
      menu: marketActorsModul?.children
        ? {
            items: marketActorsModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: subMenu?.url ? <Link href={subMenu.url}>{subMenu.title}</Link> : subMenu?.title,
      menu: subMenu?.children
        ? {
            items: subMenu.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: subMenu2?.url ? <Link href={subMenu2.url}>{subMenu2.title}</Link> : subMenu2?.title,
      menu: subMenu?.children
        ? {
            items: subMenu2?.children?.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['registrationSecurities'],
    },
  ];

  return (
    <div className={`${styles['marketActors-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['marketActors-head']}>
        <h1 className={styles.title}>{titleMap['registrationSecurities']}</h1>
        <Print />
      </div>
      <GeneralWrapper data={data} />
    </div>
  );
};

export default RegistrationSecurities;
