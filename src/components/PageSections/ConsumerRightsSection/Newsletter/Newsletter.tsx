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

import { NewsletterInterface } from './models';

import styles from './Newsletter.module.scss';

const Newsletter = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/ConsumerRights/newsletter`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as NewsletterInterface[];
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
      title: titleMap['newsletter'],
    },
  ];
  return (
    <div className={`${styles['newsletter-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['newsletter-head']}>
        <h1 className={styles['title']}>{titleMap['newsletter']}</h1>
        <Print />
      </div>
      {data && data.length > 0 && (
        <div className={`${styles.accordions} print-area`}>
          {data.map((newsletterItem) => (
            <Accordion key={newsletterItem.id} title={newsletterItem.title}>
              <div className={styles['newsletter-files']}>
                <div className={styles['files']}>
                  {newsletterItem.files.map((file) => (
                    <FileCard fileData={file} key={file.id} />
                  ))}
                </div>
                <MobileFileCards data={newsletterItem.files} />
              </div>
            </Accordion>
          ))}
        </div>
      )}
    </div>
  );
};

export default Newsletter;
