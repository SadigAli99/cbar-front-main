import React from 'react';
import Link from 'next/link';

import { executionStatusData } from '@/assets/mockdata/financialDevelopment';
import Accordion from '@/components/ui/Accordion/Accordion';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { BaseStatisticInterface } from '../../StatisticsSection/GeneralStatisticsModels';

import styles from './ExecutionStatus.module.scss';

const ExecutionStatus = async () => {
  const data: BaseStatisticInterface[] = executionStatusData;
  // Menyu dataları (SSR)
  const { asideMenuData } = await getHeaderData();

  const strategyModul = asideMenuData.find((item) => item.url === ROUTES.strategy);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: strategyModul?.url ? (
        <Link href={strategyModul.url}>{strategyModul.title}</Link>
      ) : (
        strategyModul?.title
      ),
      menu: strategyModul?.children
        ? {
            items: strategyModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['strategyExecutionStatus'],
    },
  ];
  return (
    <div className={`${styles['executionStatus-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['executionStatus-head']}>
        <h1 className={styles['title']}>{titleMap['strategyExecutionStatus']}</h1>
      </div>

      {data && data.length > 0 && (
        <div className={styles['accordion-list']}>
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

export default ExecutionStatus;
