import React from 'react';
import Link from 'next/link';

import { digitalPaymentsOverview } from '@/assets/mockdata/paymentSystemData';
import Accordion from '@/components/ui/Accordion/Accordion';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { BaseStatisticInterface } from '../../StatisticsSection/GeneralStatisticsModels';

import styles from './DigitalPaymentsOverview.module.scss';

const DigitalPaymentsOverview = async () => {
  const data: BaseStatisticInterface[] = digitalPaymentsOverview;
  const { navbarLinksData } = await getHeaderData();
  const paymentSystemModul = navbarLinksData.find((item) => item.url === ROUTES.paymentSystem);
  const subMenu = paymentSystemModul?.children?.find(
    (item) => item.url === ROUTES.digitalPaymentsInfographic,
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
      title: titleMap['digitalPaymentsOverview'],
    },
  ];
  return (
    <div className={`${styles['digitalPaymentsOverview-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['digitalPaymentsOverview-head']}>
        <h1 className={styles['title']}>{titleMap['digitalPaymentsOverview']}</h1>
        <Print />
      </div>

      {data && data.length > 0 && (
        <div className={`${styles['accordion-list']} print-area`}>
          {data.map((acc) => (
            <Accordion key={acc.id} title={acc.title}>
              {acc.files && acc?.files.length > 0 && (
                <>
                  <div className={styles['files']}>
                    {acc.files.map((file) => (
                      <FileCard fileData={file} key={file.id} />
                    ))}
                  </div>
                  <MobileFileCards data={acc.files} />
                </>
              )}
            </Accordion>
          ))}
        </div>
      )}
    </div>
  );
};

export default DigitalPaymentsOverview;
