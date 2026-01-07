import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import { changingCurrency } from '@/assets/mockdata/nationalBankNotesData';
import FaqItemAccordion from '@/components/Features/FaqComponents/FaqItemAccordion/FaqItemAccordion';
import DamagedMoneySample from '@/components/Features/NationalCurrenciesComponents/DamagedMoneySample/DamagedMoneySample';
import ExchangePoint from '@/components/Features/NationalCurrenciesComponents/ExchangePoint/ExchangePoint';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import { ChangingCurrencyInterface } from './models';

import styles from './ChangingCurrency.module.scss';

const ChangingCurrency = async () => {
  const data: ChangingCurrencyInterface = changingCurrency;
  const { navbarLinksData } = await getHeaderData();
  const moneyModul = navbarLinksData.find((item) => item.url === ROUTES.currencyCirculation);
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
      title: titleMap['changingCurrency'],
    },
  ];
  return (
    <div className={`${styles['changingCurrency-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['changingCurrency-head']}>
        <h1 className={styles['title']}>{titleMap['changingCurrency']}</h1>
        <Print />
      </div>
      <div className={`${styles['changingCurrency-main']} print-area`}>
        <div
          className={styles['changingCurrency-content']}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />
        {data.examples && data.examples.length > 0 && (
          <div className={styles.examples}>
            {data.examples.map((example) => (
              <DamagedMoneySample data={example} key={example.id} />
            ))}
          </div>
        )}
        {data.exchangePoints && data.exchangePoints.length > 0 && (
          <div className={styles.exchangePointsContainer}>
            <h2 className={styles.smallTitle}>{translate.currency_exchange_offices}</h2>
            <div className={styles.exchangePoints}>
              {data.exchangePoints.map((point) => (
                <ExchangePoint data={point} key={point.id} />
              ))}
            </div>
            <div className={styles.note}>
              <p>
                <b>{translate.note}:</b> {translate.free_banknote_exchange}
              </p>
            </div>
          </div>
        )}
        {data.identifyCounterfeitMoney && (
          <div className={styles.identifyCounterfeitMoney}>
            <h2 className={styles.smallTitle}>{translate.counterfeit_detection}?</h2>
            <div
              className={styles.description}
              dangerouslySetInnerHTML={{ __html: data.identifyCounterfeitMoney }}
            />
            <Link href={ROUTES.counterfeitMoney} className={styles.more}>
              {translate.more_details}
              <img src="/icons/arrowRightBlue2.svg" alt="" />
            </Link>
          </div>
        )}
        {data.faq && data.faq.length > 0 && (
          <div className={styles['changingCurrency-faqs']}>
            <h2 className={styles.faqsTitle}>{translate.faq_title}</h2>
            <div className={styles.faqs}>
              {data.faq.map((faqItem) => (
                <FaqItemAccordion item={faqItem} key={faqItem.id} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChangingCurrency;
