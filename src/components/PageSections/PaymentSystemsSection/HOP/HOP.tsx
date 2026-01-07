import React from 'react';
import Link from 'next/link';

import { hop } from '@/assets/mockdata/paymentSystemData';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { HOPInterface } from './models';

import styles from './HOP.module.scss';

const HOP = async () => {
  const data: HOPInterface = hop;
  const { navbarLinksData } = await getHeaderData();
  const paymentSystemModul = navbarLinksData.find((item) => item.url === ROUTES.paymentSystem);
  const subMenu = paymentSystemModul?.children?.find(
    (item) => item.url === ROUTES.settlementSystem,
  );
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
      title: titleMap['hop'],
    },
  ];
  return (
    <div className={`${styles['hop-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['hop-head']}>
        <h1 className={styles.title}>{titleMap['hop']}</h1>
        <Print />
      </div>
      <div
        className={`${styles['hop-content']} print-area`}
        dangerouslySetInnerHTML={{ __html: data.text }}
      />
    </div>
  );
};

export default HOP;
