import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import { investTokenCoinsData } from '@/assets/mockdata/nationalBankNotesData';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import { InvestmentCoinListInterface } from './models';

import styles from './InvestmentCoinList.module.scss';

const InvestmentCoinList = async () => {
  const data: InvestmentCoinListInterface = investTokenCoinsData;
  const locale = await getLocale();
  const { navbarLinksData } = await getHeaderData();
  const translate = await getTranslations(locale);
  const moneyModul = navbarLinksData.find((item) => item.url === ROUTES.currencyCirculation);
  const subMenu = moneyModul?.children?.find((item) => item.url === ROUTES.investmentCoins);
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
      title: subMenu?.url ? <Link href={subMenu.url}>{subMenu.title}</Link> : subMenu?.title,
      menu: subMenu?.children
        ? {
            items: subMenu.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['investmentCoinsInner'],
    },
  ];

  return (
    <div className={`${styles['investmentCoinList-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['investmentCoinList-head']}>
        <h1 className={styles['title']}>{titleMap['investmentCoinsInner']}</h1>
        <Print />
      </div>
      <div className={`${styles['investmentCoinList-main']} print-area`}>
        <div
          className={styles['investmentCoins-content']}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />

        {data.coins && data.coins.length > 0 && (
          <div className={styles['investmentCoinList']}>
            {data.coins.map((coin) => (
              <Link
                href={ROUTES.investmentCoinsInner.detail(
                  coin.slug[locale as keyof typeof coin.slug],
                )}
                className={styles.coin}
                key={coin.id}
              >
                <div className={styles.coinImg}>
                  <Image src={coin.image} alt="" />
                </div>
                <h2 className={styles.coinTitle}>{coin.title}</h2>
                <div className={styles.more}>
                  {translate.details}
                  <img src="/icons/arrowRightWhite.svg" alt="" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default InvestmentCoinList;
