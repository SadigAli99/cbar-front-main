import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import Accordion from '@/components/ui/Accordion/Accordion';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
// import DateFilter from '@/components/ui/DateFilter/DateFilter';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { ConsumerEventInterface } from './models';

import styles from './Events.module.scss';

const Events = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/ConsumerRights/events`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as ConsumerEventInterface[];
  const { asideMenuData } = await getHeaderData();

  const consumerRightsModul = asideMenuData.find((item) => item.url === ROUTES.consumerRights);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: consumerRightsModul?.url ? (
        <Link href={consumerRightsModul.url}>{consumerRightsModul.title}</Link>
      ) : (
        consumerRightsModul?.title
      ),
      menu: consumerRightsModul?.children
        ? {
            items: consumerRightsModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['consumerEvents'],
    },
  ];
  return (
    <div className={`${styles['consumerEvents-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['consumerEvents-head']}>
        <h1 className={styles['title']}>{titleMap['consumerEvents']}</h1>
        <Print />
      </div>
      {/* <DateFilter /> */}
      {data && data.length > 0 && (
        <div className={`${styles.accordions} print-area`}>
          {data.map((event) => (
            <Accordion key={event.id} title={event.title}>
              <div
                className={styles.accDetailTxt}
                dangerouslySetInnerHTML={{ __html: event.description }}
              />
            </Accordion>
          ))}
        </div>
      )}
    </div>
  );
};

export default Events;
