import React from 'react';
import Link from 'next/link';

import { nominations } from '@/assets/mockdata/paymentSystemData';
import FileSection from '@/components/Features/PaymentSystemComponents/FileSection/FileSection';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { NominationsInterface } from './models';

import styles from './Nominations.module.scss';

const Nominations = async () => {
  const data: NominationsInterface = nominations;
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
      title: titleMap['nominations'],
    },
  ];
  return (
    <div className={`${styles['nominations-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['nominations-head']}>
        <h1 className={styles.title}>{titleMap['nominations']}</h1>
        <Print />
      </div>
      <div className={`${styles['nominations-main']} print-area`}>
        <div
          className={styles['nominations-content']}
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

export default Nominations;
