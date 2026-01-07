'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

import Accordion from '@/components/ui/Accordion/Accordion';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import { AnnualReportInterface, AnnualReportProps } from './models';

import styles from './AnnualReport.module.scss';

const AnnualReport: React.FC<AnnualReportProps> = ({ data, breadCrumb, pageTitle, titleHome }) => {
  const [list, setList] = useState(data.data);
  const [page, setPage] = useState(1);
  const totalPages = data.totalPageCount;
  const t = useTranslations();
  const publicationsModul = breadCrumb.find((item) => item.url === ROUTES.publicationsResearches);

  const breadcrumbItems = [
    { title: <Link href="/">{titleHome}</Link> },
    {
      title: publicationsModul?.url ? (
        <Link href={publicationsModul.url}>{publicationsModul.title}</Link>
      ) : (
        publicationsModul?.title
      ),
      menu: publicationsModul?.children
        ? {
            items: publicationsModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    { title: pageTitle },
  ];

  const loadMore = async () => {
    const nextPage = page + 1;

    const res = await fetch(`/api/proxy/Publication/annual-report?Page=${nextPage}&PageSize=10`);
    const newData = (await res.json()) as AnnualReportInterface;

    setList((prev) => [...prev, ...newData.data]);
    setPage(nextPage);
  };

  return (
    <div className={`${styles['annualReport-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['annualReport-head']}>
        <h1 className={styles['title']}>{pageTitle}</h1>
        <Print />
      </div>

      {!!list?.length && (
        <div className={`${styles['accordion-list']} print-area`}>
          {list.map((acc) => (
            <Accordion key={acc.id} title={acc.title}>
              {!!acc.files?.length && (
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

      {page < totalPages && (
        <button className={styles.pagination_more} onClick={() => void loadMore()} type="button">
          <p>{t('for_more_information')}</p>
          <img src="/icons/downWhite.svg" alt="" />
        </button>
      )}
    </div>
  );
};

export default AnnualReport;
