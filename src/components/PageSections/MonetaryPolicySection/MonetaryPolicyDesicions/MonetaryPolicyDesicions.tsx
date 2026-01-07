import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import DesicionItem from '@/components/Features/MonetaryPolicyComponents/DesicionItem/DesicionItem';
import DesicionTable from '@/components/Features/MonetaryPolicyComponents/DesicionTable/DesicionTable';
import Posters from '@/components/Features/MonetaryPolicyComponents/Posters/Posters';
import Accordion from '@/components/ui/Accordion/Accordion';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { MonetaryDesicionInterface } from './models';

import styles from './MonetaryPolicyDesicions.module.scss';

const MonetaryPolicyDesicions = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/MonetaryPolicy/decisions`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as MonetaryDesicionInterface;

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
      title: titleMap['monetaryPolicyDecisions'],
    },
  ];
  return (
    <div className={`${styles.monetaryPolicyDesicionsContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.monetaryPolicyDesicionsHead}>
        <h1 className={styles.title}>{titleMap['monetaryPolicyDecisions']}</h1>
        <Print />
      </div>
      <div className={`${styles.monetaryPolicyDesicionsMain} print-area`}>
        {data.decision && data.decision.length > 0 && (
          <div className={styles.accordionList}>
            {data.decision.map((acc) => (
              <Accordion key={acc.id} title={String(acc.year)}>
                <DesicionItem item={acc.decisions} key={acc.id} />
              </Accordion>
            ))}
          </div>
        )}
        {data.desicionTable?.table && <DesicionTable tableData={data.desicionTable} />}
        {data.posters && data.posters.length > 0 && <Posters posterData={data.posters} />}
      </div>
    </div>
  );
};

export default MonetaryPolicyDesicions;
