import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import { investTokenSalesAgentData } from '@/assets/mockdata/nationalBankNotesData';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import { InvestmentSalesAgentInterface } from './models';

import styles from './InvestmentSalesAgent.module.scss';

const InvestmentSalesAgent = async () => {
  const data: InvestmentSalesAgentInterface = investTokenSalesAgentData;
  const { navbarLinksData } = await getHeaderData();
  const moneyModul = navbarLinksData.find((item) => item.url === ROUTES.currencyCirculation);
  const subMenu = moneyModul?.children?.find((item) => item.url === ROUTES.investmentCoins);
  const locale = await getLocale();
  const translate = await getTranslations(locale);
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
      title: titleMap['investmentSalesAgents'],
    },
  ];
  return (
    <div className={`${styles['investmentSalesAgent-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['investmentSalesAgent-head']}>
        <h1 className={styles['title']}>{titleMap['investmentSalesAgents']}</h1>
        <Print />
      </div>
      <div className={`${styles['investmentSalesAgent-main']} print-area`}>
        <div
          className={styles['investmentSalesAgent-content']}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />
        {data.agents && data.agents.length > 0 && (
          <div className={styles.salesAgents}>
            <h2 className={styles.smallTitle}>{translate.authorized_sales_agents}:</h2>
            <div className={styles['salesAgents-list']}>
              {data.agents.map((agent) => (
                <div className={styles.agentItem} key={agent.id}>
                  <img src="/icons/buildingBlue.svg" alt="" />
                  <p>{agent.title}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InvestmentSalesAgent;
