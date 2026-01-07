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

import { DocumentInterface } from './models';

import styles from './Documents.module.scss';

const Documents = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/ConsumerRights/documents`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as DocumentInterface;
  const translate = await getTranslations(locale);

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
      title: titleMap['documents'],
    },
  ];
  return (
    <div className={`${styles['documents-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['documents-head']}>
        <h1 className={styles['title']}>{titleMap['documents']}</h1>
        <Print />
      </div>
      <div className={`${styles.documentsMain} print-area`}>
        {data.accordions && data.accordions.length > 0 && (
          <div className={styles.accordions}>
            {data.accordions.map((document) => (
              <Accordion key={document.id} title={document.title}>
                <div
                  className={styles.accDetailTxt}
                  dangerouslySetInnerHTML={{ __html: document.description }}
                />
                {document.files && document.files.length > 0 && (
                  <div className={styles['documents-files']}>
                    <div className={styles['files']}>
                      {document.files.map((file) => (
                        <FileCard fileData={file} key={file.id} />
                      ))}
                    </div>
                    <MobileFileCards data={document?.files} />
                  </div>
                )}
              </Accordion>
            ))}
          </div>
        )}
        {data.paymentServices && data.paymentServices.length > 0 && (
          <div className={styles.paymentService}>
            <h2 className={styles.sectionTitle}>{translate.payment_services}</h2>
            <div className={styles['paymentService-files']}>
              <div className={styles['files']}>
                {data.paymentServices.map((file) => (
                  <FileCard fileData={file} key={file.id} />
                ))}
              </div>
              <MobileFileCards data={data.paymentServices} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Documents;
