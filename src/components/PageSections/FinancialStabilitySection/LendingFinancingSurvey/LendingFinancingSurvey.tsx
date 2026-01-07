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
import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import { LendingFinancingInterface } from './models';

import styles from './LendingFinancingSurvey.module.scss';

const LendingFinancingSurvey = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/FinancialStability/financing`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as LendingFinancingInterface;
  // Menyu dataları (SSR)

  const translate = await getTranslations(locale);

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
      title: titleMap['surveyLendingFinancing'],
    },
  ];
  return (
    <div className={`${styles.lendingFinancingContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.lendingFinancingHead}>
        <h1 className={styles.title}>{titleMap['surveyLendingFinancing']}</h1>
        <Print />
      </div>
      <div className={`${styles.lendingFinancingMain} print-area`}>
        <div
          className={styles.lendingFinancingContent}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />

        {data.surveys && data.surveys.length > 0 && (
          <div className={styles['accordion-list']}>
            {data.surveys.map((acc) => (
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

        <div className={styles.surveyForm}>
          <h2 className={styles.surveyFormTitle}>{translate.lending_funding_survey}</h2>
          {data.files && data.files.length > 0 && (
            <div className={styles.surveyFiles}>
              <div className={styles.files}>
                {data.files.map((fileItem) => (
                  <FileCard fileData={fileItem} key={fileItem.id} />
                ))}
              </div>
              <MobileFileCards data={data.files} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LendingFinancingSurvey;
