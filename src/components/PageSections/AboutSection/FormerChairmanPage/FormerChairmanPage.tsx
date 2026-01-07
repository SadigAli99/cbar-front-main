import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import AboutSlide from '@/components/Features/AboutComponents/AboutSlide/AboutSlide';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { FormerChairman } from './models';

import styles from './FormerChairmanPage.module.scss';

const FormerChairmanPage: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  //  API fetch
  const res = await fetch(`${baseUrl}/About/former-chairman`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch Former Chairmen data');
  }

  const data = (await res.json()) as FormerChairman;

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
      title: titleMap['formerChairmen'],
    },
  ];

  return (
    <>
      <div className={`${styles.formerChairmanContainer} p-lr`}>
        <BreadcrumbWrapper menu={breadcrumbItems} />
      </div>
      <AboutSlide slideData={data.formerChairmen} title={titleMap['formerChairmen']} />
    </>
  );
};

export default FormerChairmanPage;
