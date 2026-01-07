import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import { specialCoinListData } from '@/assets/mockdata/nationalBankNotesData';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import { CommemorativeCoinInterface } from './models';

import styles from './CommemorativeCoin.module.scss';

const CommemorativeCoin = async () => {
  const data: CommemorativeCoinInterface[] = specialCoinListData;
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  const { navbarLinksData } = await getHeaderData();
  const moneyModul = navbarLinksData.find((item) => item.url === ROUTES.currencyCirculation);
  const subMenu = moneyModul?.children?.find((item) => item.url === ROUTES.commemorativeCurrency);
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
      title: titleMap['commemorativeCurrencyCoin'],
    },
  ];
  return (
    <div className={`${styles['commemorativeCoin-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['commemorativeCoin-head']}>
        <h1 className={styles['title']}>{titleMap['commemorativeCurrencyCoin']}</h1>
        <Print />
      </div>

      {data && data.length > 0 && (
        <div className={`${styles['commemorativeCoin-list']} print-area`}>
          {data.map((coin) => (
            <Link
              href={ROUTES.commemorativeCurrencyCoin.detail(coin.id)}
              className={styles.commemorativeCoin}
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
  );
};

export default CommemorativeCoin;
