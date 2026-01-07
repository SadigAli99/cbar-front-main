import React from 'react';
import Image from 'next/image';
import { getLocale } from 'next-intl/server';

import { speacialCurrencyData } from '@/assets/mockdata/nationalBankNotesData';
import CommemorativeCurrencySale from '@/components/Features/NationalCurrenciesComponents/CommemorativeCurrencySale/CommemorativeCurrencySale';
import Accordion from '@/components/ui/Accordion/Accordion';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { Link } from '@/i18n/navigation';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import { CommemorativeCurrencyInterface } from './models';

import styles from './CommemorativeCurrency.module.scss';

const categoryRoutes: Record<'papers' | 'coins' | 'agents', string> = {
  papers: ROUTES.commemorativeCurrencyPaper.list,
  coins: ROUTES.commemorativeCurrencyCoin.list,
  agents: ROUTES.commemorativeSalesAgents,
};

const CommemorativeCurrency = async () => {
  const data: CommemorativeCurrencyInterface = speacialCurrencyData;
  const locale = await getLocale();
  const translate = await getTranslations(locale);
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
      title: titleMap['commemorativeCurrency'],
    },
  ];
  return (
    <div className={`${styles['commemorativeCurrency-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['commemorativeCurrency-head']}>
        <h1 className={styles['title']}>{titleMap['commemorativeCurrency']}</h1>
        <Print />
      </div>
      <div className={`${styles['commemorativeCurrency-main']} print-area`}>
        <div
          className={styles['commemorativeCurrency-content']}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />
        {data.categories && data.categories.length > 0 && (
          <div className={styles['commemorativeCurrency-categories']}>
            {data.categories.map((category) => (
              <Link
                href={categoryRoutes[category.type]}
                className={styles.categoryLink}
                key={category.id}
              >
                <div className={styles.categoryImg}>
                  <Image src={category.image} alt="" />
                </div>
                <h2 className={styles.categoryName}>{category.title}</h2>
              </Link>
            ))}
          </div>
        )}
        <div className={styles.onlySalesSystem}>
          <h2 className={styles.onlySalesSystemTitle}>{data.onlineSaleSystem.title}</h2>
          <div
            className={styles.onlySalesSystemDescription}
            dangerouslySetInnerHTML={{ __html: data.onlineSaleSystem.description }}
          />
          <Link href={data.onlineSaleSystem.link} className={styles.onlySalesSystemLink}>
            {translate.switch_sales_system}
            <img src="/icons/arrowRightBlue2.svg" alt="" />
          </Link>
          <div className={styles.onSaleCommemorativeContainer}>
            <Accordion title={data.onlineSaleSystem.specialCurrenciesList.title}>
              <CommemorativeCurrencySale
                commemorativeData={data.onlineSaleSystem.specialCurrenciesList}
              />
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommemorativeCurrency;
