import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { investTokensData } from '@/assets/mockdata/nationalBankNotesData';
import RefundInvestmentCoin from '@/components/Features/NationalCurrenciesComponents/RefundInvestmentCoin/RefundInvestmentCoin';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { InvestmentInterface } from './models';

import styles from './InvestmentCoins.module.scss';

const categoryRoutes: Record<'coins' | 'salesagent', string> = {
  coins: ROUTES.investmentCoinsInner.list,
  salesagent: ROUTES.investmentSalesAgents,
};

const InvestmentCoins = async () => {
  const data: InvestmentInterface = investTokensData;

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
      title: titleMap['investmentCoins'],
    },
  ];
  return (
    <div className={`${styles['investmentCoins-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['investmentCoins-head']}>
        <h1 className={styles['title']}>{titleMap['investmentCoins']}</h1>
        <Print />
      </div>
      <div className={`${styles['investmentCoins-main']} print-area`}>
        <div
          className={styles['investmentCoins-content']}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />
        {data.categories && data.categories.length > 0 && (
          <div className={styles['investmentCoins-categories']}>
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
        <RefundInvestmentCoin data={data.refund} />
      </div>
    </div>
  );
};

export default InvestmentCoins;
