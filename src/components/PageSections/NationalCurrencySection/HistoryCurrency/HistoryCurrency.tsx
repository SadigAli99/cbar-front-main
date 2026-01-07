'use client';
import React, { useState } from 'react';
import Link from 'next/link';

import CommonHistory from '@/components/Features/NationalCurrenciesComponents/CommonHistoryContent/CommonHistory';
import EraBefore20thContent from '@/components/Features/NationalCurrenciesComponents/EraBefore20thContent/EraBefore20thContent';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import { HistoryCurrencyProps } from './models';

import styles from './HistoryCurrency.module.scss';

const HistoryCurrency: React.FC<HistoryCurrencyProps> = ({
  data,
  breadCrumb,
  pageTitle,
  titleHome,
}) => {
  const [activePeriod, setActivePeriod] = useState<number>(data[0].id);

  const moneyModul = breadCrumb.find((item) => item.url === ROUTES.currencyCirculation);
  const subMenu = moneyModul?.children?.find(
    (item) => item.url === ROUTES.currencyWithDrawnCirculation,
  );

  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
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
      title: pageTitle,
    },
  ];
  return (
    <div className={`${styles['historyCurrency-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['historyCurrency-head']}>
        <h1 className={styles['title']}>{pageTitle}</h1>
        <Print />
      </div>

      {data && data.length > 0 && (
        <div className={`${styles['historyCurrency-main']} print-area`}>
          {/* Tabs */}
          <div className={styles.periodTabs}>
            {data.map((item) => (
              <button
                key={item.id}
                className={`${styles.periodTab} ${activePeriod === item.id ? styles.active : ''}`}
                type="button"
                onClick={() => setActivePeriod(item.id)}
              >
                {item.title}
              </button>
            ))}
          </div>

          {/* Content */}
          {data.map((item) =>
            activePeriod === item.id ? (
              item.prevXX ? (
                <EraBefore20thContent key={item.id} data={item.prevXX} />
              ) : item.nextXX ? (
                <CommonHistory key={item.id} data={item.nextXX} />
              ) : null
            ) : null,
          )}
        </div>
      )}
    </div>
  );
};

export default HistoryCurrency;
