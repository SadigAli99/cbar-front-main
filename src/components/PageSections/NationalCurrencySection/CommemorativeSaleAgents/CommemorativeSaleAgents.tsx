import React from 'react';
import Link from 'next/link';

import { salesAgentsData } from '@/assets/mockdata/nationalBankNotesData';
import CommemorativeCurrencySale from '@/components/Features/NationalCurrenciesComponents/CommemorativeCurrencySale/CommemorativeCurrencySale';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { CommemorativeSalesAgentInterface } from './models';

import styles from './CommemorativeSaleAgents.module.scss';

const CommemorativeSaleAgents = async () => {
  const data: CommemorativeSalesAgentInterface = salesAgentsData;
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
      title: titleMap['commemorativeSalesAgents'],
    },
  ];

  return (
    <div className={`${styles['salesAgents-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['salesAgents-head']}>
        <h1 className={styles['title']}>{titleMap['commemorativeSalesAgents']}</h1>
        <Print />
      </div>
      <div className={`${styles['salesAgents-main']} print-area`}>
        <div
          className={styles['salesAgents-content']}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />
        <div className={styles.onSaleCommemorativeContainer}>
          <h2 className={styles.onlySalesSystemTitle}>{data.specialCurrenciesList.title}</h2>
          <CommemorativeCurrencySale commemorativeData={data.specialCurrenciesList} />
        </div>
      </div>
    </div>
  );
};

export default CommemorativeSaleAgents;
