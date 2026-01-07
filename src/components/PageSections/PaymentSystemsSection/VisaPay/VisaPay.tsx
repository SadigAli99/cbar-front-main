import React from 'react';
import Link from 'next/link';

import { payWithVisa } from '@/assets/mockdata/paymentSystemData';
import { PayWinInterface } from '@/components/Features/PaymentSystemComponents/PayWinWrapper/models';
import PayWinWrapper from '@/components/Features/PaymentSystemComponents/PayWinWrapper/PayWinWrapper';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import styles from './VisaPay.module.scss';

const VisaPay = async () => {
  const data: PayWinInterface = payWithVisa;
  const { navbarLinksData } = await getHeaderData();
  const paymentSystemModul = navbarLinksData.find((item) => item.url === ROUTES.paymentSystem);
  const subMenu = paymentSystemModul?.children?.find(
    (item) => item.url === ROUTES.governmentPrograms,
  );
  const subMenu2 = subMenu?.children?.find((item) => item.url === ROUTES.payWithCard2020);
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
      title: subMenu2?.url ? <Link href={subMenu2.url}>{subMenu2.title}</Link> : subMenu2?.title,
      menu: subMenu2?.children
        ? {
            items: subMenu2.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['payWithVisa'],
    },
  ];
  return (
    <div className={`${styles['visaPay-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['visaPay-head']}>
        <h1 className={styles.title}>{titleMap['payWithVisa']}</h1>
        <Print />
      </div>
      <PayWinWrapper data={data} />
    </div>
  );
};

export default VisaPay;
