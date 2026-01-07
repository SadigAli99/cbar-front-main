import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import AsideInfoItem from '@/components/Features/VacancyDetailComponents/AsideInfoItem/AsideInfoItem';
import DetailContent from '@/components/Features/VacancyDetailComponents/DetailContent/DetailContent';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import type { VacancyDetailInterface } from './models';

import styles from './VacancyDetail.module.scss';

const VacancyDetail = async ({ slug }: { slug: string }) => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/Career/vacancy-detail/${slug}`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  const data = (await res.json()) as VacancyDetailInterface;

  const translate = await getTranslations(locale);

  // Menyu dataları (SSR)
  const { asideMenuData } = await getHeaderData();

  const careerModul = asideMenuData.find((item) => item.url === ROUTES.career);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: careerModul?.url ? (
        <Link href={careerModul.url}>{careerModul.title}</Link>
      ) : (
        careerModul?.title
      ),
      menu: careerModul?.children
        ? {
            items: careerModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: <Link href={ROUTES.vacancies}>{titleMap['vacancies']}</Link>,
    },
    {
      title: data.vacancyTitle,
    },
  ];

  return (
    <div className={`${styles.vacancyDetailContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.vacancyDetailHead}>
        <h1 className={styles.title}>{data.vacancyTitle}</h1>
        <Print />
      </div>

      <div className={`${styles.vacancyDetail} print-area`}>
        <aside className={styles.detailAside}>
          <div className={styles.asideInfoBox}>
            <AsideInfoItem title={translate.division} description={data.department} />
            <AsideInfoItem title={translate.employment_type} description={data.employmentType} />
            <AsideInfoItem title={translate.expiration_date} description={data.deadline} />
            <AsideInfoItem title={translate.place_work} description={data.workplace} />
          </div>

          <a href={data.url} className={styles.applyUrl}>
            {translate.apply}
          </a>
        </aside>

        {!!data.details?.length && (
          <div className={styles.detailContent}>
            {data.details.map((contentItem) => (
              <DetailContent content={contentItem} key={contentItem.id} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default VacancyDetail;
