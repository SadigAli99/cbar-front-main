import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { financialDevelopmentData } from '@/assets/mockdata/financialDevelopment';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { FinancialDevelopmentInterface } from './models';

import styles from './FinancialDevelopmentStrategy.module.scss';

const FinancialDevelopmentStrategy: React.FC = async () => {
  const data: FinancialDevelopmentInterface = financialDevelopmentData;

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
      title: titleMap['strategyInner'],
    },
  ];

  return (
    <div className={`${styles.financialDevelopmentContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.financialDevelopmentHead}>
        <h1 className={styles.title}>{titleMap['strategyInner']}</h1>
        <Print />
      </div>
      <div className={`${styles.financialDevelopmentContent} print-area`}>
        <div className={styles.image}>
          <Image src={data.image} alt="" />
        </div>
        <div className={styles.content} dangerouslySetInnerHTML={{ __html: data.content }} />
      </div>
      <div className={styles.financialDevelopmentFile}>
        <h2 className={styles.fileTitle}>{data.file.headTitle}</h2>
        <a href={data.file.url} target="_blank" className={styles.file} rel="noreferrer">
          {data.file.fileTitle}
        </a>
      </div>
    </div>
  );
};

export default FinancialDevelopmentStrategy;
