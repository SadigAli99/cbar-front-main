import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import Accordion from '@/components/ui/Accordion/Accordion';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { FinancialStabilityReportInterface } from './models';

import styles from './Report.module.scss';

const Report = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/FinancialStability/report`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as FinancialStabilityReportInterface;

  // Menyu dataları (SSR)
  const { navbarLinksData } = await getHeaderData();

  const financialStabilityModul = navbarLinksData.find(
    (item) => item.url === ROUTES.financialStability,
  );
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: financialStabilityModul?.url ? (
        <Link href={financialStabilityModul.url}>{financialStabilityModul.title}</Link>
      ) : (
        financialStabilityModul?.title
      ),
      menu: financialStabilityModul?.children
        ? {
            items: financialStabilityModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['financialStabilityReport'],
    },
  ];

  return (
    <div className={`${styles.financialStabilityReportContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.financialStabilityReportHead}>
        <h1 className={styles.title}>{titleMap['financialStabilityReport']}</h1>
        <Print />
      </div>
      <div className={`${styles.reportMain} print-area`}>
        <div
          className={styles.financialStabilityReportContent}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />
        {data.reports && data.reports.length > 0 && (
          <div className={styles['accordion-list']}>
            {data.reports.map((acc) => (
              <Accordion key={acc.id} title={acc.title}>
                {acc.files && acc?.files.length > 0 && (
                  <>
                    <div className={styles.files}>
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
    </div>
  );
};

export default Report;
