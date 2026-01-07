import React from 'react';
import Link from 'next/link';

import { fakeCurrency } from '@/assets/mockdata/nationalBankNotesData';
import CheckFakeMoney from '@/components/Features/NationalCurrenciesComponents/CheckFakeMoney/CheckFakeMoney';
import CounterfeitStatistics from '@/components/Features/NationalCurrenciesComponents/CounterfeitStatistics/CounterfeitStatistics';
import MonitoringSystem from '@/components/Features/NationalCurrenciesComponents/MonitoringSystem/MonitoringSystem';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { CounterfeitMoneyInterface } from './models';

import styles from './CounterfeitMoney.module.scss';

const CounterfeitMoney = async () => {
  const data: CounterfeitMoneyInterface = fakeCurrency;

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
      title: titleMap['counterfeitMoney'],
    },
  ];
  return (
    <div className={`${styles['counterfeitMoney-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['counterfeitMoney-head']}>
        <h1 className={styles['title']}>{titleMap['counterfeitMoney']}</h1>
        <Print />
      </div>
      <div className={`${styles['counterfeitMoney-main']} print-area`}>
        {data.text && <MonitoringSystem text={data.text} />}
        {data.statistics && <CounterfeitStatistics data={data.statistics} />}
        <CheckFakeMoney />
      </div>
    </div>
  );
};

export default CounterfeitMoney;
