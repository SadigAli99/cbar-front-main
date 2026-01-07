import React from 'react';
import Link from 'next/link';

import { digitalPaymentStrategy } from '@/assets/mockdata/paymentSystemData';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { DigitalPaymentStrategyInterface } from './models';

import styles from './DigitalPaymentStrategy.module.scss';

const DigitalPaymentStrategy = async () => {
  const data: DigitalPaymentStrategyInterface = digitalPaymentStrategy;
  const { navbarLinksData } = await getHeaderData();
  const paymentSystemModul = navbarLinksData.find((item) => item.url === ROUTES.paymentSystem);
  const subMenu = paymentSystemModul?.children?.find(
    (item) => item.url === ROUTES.governmentPrograms,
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
      title: titleMap['digitalPaymentStrategy'],
    },
  ];
  return (
    <div className={`${styles['digitalPaymentStrategy-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['digitalPaymentStrategy-head']}>
        <h1 className={styles.title}>{titleMap['digitalPaymentStrategy']}</h1>
        <Print />
      </div>
      {data?.files && data?.files.length > 0 && (
        <div className={`${styles['digitalPaymentStrategy-files']} print-area`}>
          <div className={styles['files']}>
            {data.files.map((file) => (
              <FileCard fileData={file} key={file.id} />
            ))}
          </div>
          <MobileFileCards data={data?.files} />
        </div>
      )}
    </div>
  );
};

export default DigitalPaymentStrategy;
