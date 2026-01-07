import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import CoinMoneySlide from '@/components/Features/NationalCurrenciesComponents/CoinMoneySlide/CoinMoneySlide';
import PaperMoneySlide from '@/components/Features/NationalCurrenciesComponents/PaperMoneySlide/PaperMoneySlide';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { CurrencyCirculationInterface } from './models';

import styles from './CurrencyCirculation.module.scss';

const CurrencyCirculation = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/NationalBankNote/currency-circulation`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as CurrencyCirculationInterface;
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
      title: titleMap['currencyCirculation'],
    },
  ];
  return (
    <div className={`${styles['currencyCirculation-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['currencyCirculation-head']}>
        <h1 className={styles['title']}>{titleMap['currencyCirculation']}</h1>
        <Print />
      </div>
      <div className={`${styles['currencyCirculation-main']} print-area`}>
        <div
          className={styles['currencyCirculation-content']}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />
        <div className={styles.currencyCirculationSliders}>
          {data.paperMoneys && <PaperMoneySlide data={data.paperMoneys} />}
          {data.metalMoneys && <CoinMoneySlide data={data.metalMoneys} />}
        </div>
      </div>
    </div>
  );
};

export default CurrencyCirculation;
