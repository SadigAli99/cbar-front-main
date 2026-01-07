import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import StatuteAccordion from '@/components/Features/AboutComponents/StatuteAccordion/StatuteAccordion';
import StructureImage from '@/components/Features/AboutComponents/StructureImage/StructureImage';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { OrgStructureInterface } from './models';

import styles from './OrganizationalStructurePage.module.scss';

const OrganizationalStructurePage: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // 🔹 API-dən fetch ilə data götürürük
  const res = await fetch(`${baseUrl}/About/structure`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə ən son datanı gətirir
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as OrgStructureInterface;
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
      title: titleMap['organizationalStructure'], // API-dən gələn başlıq
    },
  ];
  return (
    <div className={`${styles.orgStructureContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />

      <div className={styles.orgStructureHead}>
        <h1 className={styles.title}>{titleMap['organizationalStructure']}</h1>
      </div>
      <div
        className={styles.orgStructureContent}
        dangerouslySetInnerHTML={{ __html: data.structureCaption.description }}
      />
      {data.structureCaption.image && <StructureImage image={data.structureCaption.image} />}
      {data.statutes && data.statutes.length > 0 && <StatuteAccordion statutes={data.statutes} />}
    </div>
  );
};

export default OrganizationalStructurePage;
