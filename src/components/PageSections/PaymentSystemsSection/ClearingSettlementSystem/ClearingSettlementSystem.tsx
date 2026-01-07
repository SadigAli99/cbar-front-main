import React from 'react';
import Link from 'next/link';

import { clearingSettlementSystem } from '@/assets/mockdata/paymentSystemData';
import FileSection from '@/components/Features/PaymentSystemComponents/FileSection/FileSection';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { SettlementSystemInterface } from '../SettlementSystem/models';

import styles from './ClearingSettlementSystem.module.scss';

const ClearingSettlementSystem = async () => {
  const data: SettlementSystemInterface = clearingSettlementSystem;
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
      title: titleMap['clearingSettlementSystem'],
    },
  ];
  return (
    <div className={`${styles['clearingSettlementSystem-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['clearingSettlementSystem-head']}>
        <h1 className={styles.title}>{titleMap['clearingSettlementSystem']}</h1>
        <Print />
      </div>
      <div className={`${styles['clearingSettlementSystem-main']} print-area`}>
        <div
          className={styles['clearingSettlementSystem-content']}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />
        {data.filesSection && data.filesSection.length > 0 && (
          <div className={styles.fileSections}>
            {data.filesSection.map((section) => (
              <FileSection key={section.id} data={section} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClearingSettlementSystem;
