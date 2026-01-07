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

import type { CreditInstitution } from './models';

import styles from './CreditInstitutions.module.scss';

const CreditInstitutions: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  const res = await fetch(`${baseUrl}/Statistical/credit-institution`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-cache',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as CreditInstitution[];

  // Menyu dataları (SSR)
  const { headerLinksData } = await getHeaderData();

  const statisticModul = headerLinksData.find((item) => item.url === ROUTES.statistics);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: statisticModul?.url ? (
        <Link href={statisticModul.url}>{statisticModul.title}</Link>
      ) : (
        statisticModul?.title
      ),
      menu: statisticModul?.children
        ? {
            items: statisticModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    ...(statisticModul?.children
      ?.filter((item) => item.children)
      .map((item) => ({
        title: item.title,
        menu: {
          items: item.children!.map((child) => ({
            key: child.id.toString(),
            label: <Link href={child.url ?? '#'}>{child.title}</Link>,
          })),
        },
      })) ?? []),
    {
      title: titleMap['creditInstitutionsStatistics'],
    },
  ];
  return (
    <div className={`${styles['creditInstitution-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />

      <div className={styles['creditInstitution-head']}>
        <h1 className={styles['title']}>{titleMap['creditInstitutionsStatistics']}</h1>
        <Print />
      </div>

      {data && data.length > 0 && (
        <div className={`${styles['accordion-list']} print-area`}>
          {data.map((acc) => (
            <Accordion key={acc.id} title={acc.title}>
              {acc.files && acc.files.length > 0 && (
                <>
                  <div className={styles['files']}>
                    {acc.files.map((file) => (
                      <FileCard key={file.id} fileData={file} />
                    ))}
                  </div>
                  <MobileFileCards data={acc.files} />
                </>
              )}

              {acc.filesData && acc.filesData.length > 0 && (
                <div className={styles['files-group']}>
                  {acc.filesData.map((acc_group) => (
                    <div key={acc_group.id} className={styles['file-group-item']}>
                      <h2 className={styles['files-group-title']}>{acc_group.title}</h2>
                      {acc_group.files && acc_group.files.length > 0 && (
                        <>
                          <div className={styles['files']}>
                            {acc_group.files.map((file) => (
                              <FileCard key={file.id} fileData={file} />
                            ))}
                          </div>
                          <MobileFileCards data={acc_group.files} />
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {acc.subCategories && acc.subCategories.length > 0 && (
                <div className={styles['sub_acc']}>
                  {acc.subCategories.map((sub) => (
                    <Accordion key={sub.id} title={sub.title}>
                      {sub.files && sub.files.length > 0 && (
                        <>
                          <div className={styles['files']}>
                            {sub.files.map((file) => (
                              <FileCard key={file.id} fileData={file} />
                            ))}
                          </div>
                          <MobileFileCards data={sub.files} />
                        </>
                      )}
                    </Accordion>
                  ))}
                </div>
              )}
            </Accordion>
          ))}
        </div>
      )}
    </div>
  );
};

export default CreditInstitutions;
