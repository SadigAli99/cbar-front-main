import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { CurrencyWithDrawnCirculationInterface } from './models';

import styles from './CurrencyWithDrawnCirculation.module.scss';

const CurrencyWithDrawnCirculation = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/NationalBankNote/currency-out-of-circulation`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as CurrencyWithDrawnCirculationInterface;

  const { navbarLinksData } = await getHeaderData();
  const moneyModul = navbarLinksData.find((item) => item.url === ROUTES.currencyCirculation);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: moneyModul?.url ? (
        <Link href={moneyModul.url}>{moneyModul.title}</Link>
      ) : (
        moneyModul?.title
      ),
      menu: moneyModul?.children
        ? {
            items: moneyModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['currencyWithDrawnCirculation'],
    },
  ];
  return (
    <div className={`${styles['withDrawn-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['withDrawn-head']}>
        <h1 className={styles['title']}>{titleMap['currencyWithDrawnCirculation']}</h1>
        <Print />
      </div>
      <div className={`${styles['withDrawn-main']} print-area`}>
        <div
          className={styles['withDrawn-content']}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />
        {data.categories?.length > 0 && (
          <div className={styles.withDrawnCategories}>
            {data.categories.map((category) => (
              <Link
                href={
                  category.type === 'paper'
                    ? ROUTES.currencyWithDrawnCirculationBanknotes
                    : ROUTES.currencyWithDrawnCirculationCoins
                }
                className={styles.withDrawnCategory}
                key={category.id}
              >
                <div className={styles.categoryImage}>
                  <Image src={category.image} alt="" width={160} height={80} />
                </div>
                <h2 className={styles.categoryTitle}>{category.title}</h2>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CurrencyWithDrawnCirculation;
