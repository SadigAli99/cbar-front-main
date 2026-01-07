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

import { MonetaryDirectionsProps } from './models';

import styles from './MonetaryPolicyDirections.module.scss';

const MonetaryPolicyDirections = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/MonetaryPolicy/directions`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as MonetaryDirectionsProps;

  const translate = await getTranslations(locale);

  const { navbarLinksData } = await getHeaderData();

  const monetaryPolicyModul = navbarLinksData.find((item) => item.url === ROUTES.monetaryPolicy);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: monetaryPolicyModul?.url ? (
        <Link href={monetaryPolicyModul.url}>{monetaryPolicyModul.title}</Link>
      ) : (
        monetaryPolicyModul?.title
      ),
      menu: monetaryPolicyModul?.children
        ? {
            items: monetaryPolicyModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['monetaryPolicyDirections'],
    },
  ];
  return (
    <div className={`${styles.monetaryPolicyDirectionsContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.monetaryPolicyDirectionsHead}>
        <h1 className={styles.title}>{titleMap['monetaryPolicyDirections']}</h1>
        <Print />
      </div>
      <div className={`${styles.monetaryPolicyDirectionsMain} print-area`}>
        <h2 className={styles.smallTitle}>{translate.main_directions_monetary_policy}</h2>
        {data.directions && data.directions.length > 0 && (
          <div className={styles.accordionList}>
            {data.directions.map((acc) => (
              <Accordion key={acc.id} title={acc.title}>
                {acc.directions && acc?.directions.length > 0 && (
                  <>
                    <div className={styles.files}>
                      {acc.directions.map((file) => (
                        <FileCard fileData={file} key={file.id} />
                      ))}
                    </div>
                    <MobileFileCards data={acc.directions} />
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

export default MonetaryPolicyDirections;
