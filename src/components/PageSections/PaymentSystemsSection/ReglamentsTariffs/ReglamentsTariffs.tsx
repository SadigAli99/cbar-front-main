import React from 'react';
import Link from 'next/link';

import { reglamentsTariffs } from '@/assets/mockdata/paymentSystemData';
import FileSection from '@/components/Features/PaymentSystemComponents/FileSection/FileSection';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { ReglamentsTariffsInterface } from './models';

import styles from './ReglamentsTariffs.module.scss';

const ReglamentsTariffs = async () => {
  const data: ReglamentsTariffsInterface = reglamentsTariffs;
  const { navbarLinksData } = await getHeaderData();
  const paymentSystemModul = navbarLinksData.find((item) => item.url === ROUTES.paymentSystem);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: paymentSystemModul?.url ? (
        <Link href={paymentSystemModul.url}>{paymentSystemModul.title}</Link>
      ) : (
        paymentSystemModul?.title
      ),
      menu: paymentSystemModul?.children
        ? {
            items: paymentSystemModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['reglamentsTariffs'],
    },
  ];
  return (
    <div className={`${styles['reglamentsTariffs-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['reglamentsTariffs-head']}>
        <h1 className={styles.title}>{titleMap['reglamentsTariffs']}</h1>
        <Print />
      </div>
      {data.filesSection && data.filesSection.length > 0 && (
        <div className={`${styles.fileSections} print-area`}>
          {data.filesSection.map((section) => (
            <FileSection key={section.id} data={section} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ReglamentsTariffs;
