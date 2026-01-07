'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import dayjs from 'dayjs';

import ExchangeRateConverter from '@/components/Features/ExchangeRateComponents/ExchangeRateConverter/ExchangeRateConverter';
import ExchangeRateList from '@/components/Features/ExchangeRateComponents/ExchangeRateList/ExchangeRateList';
import ExchangeRateOneList from '@/components/Features/ExchangeRateComponents/ExchangeRateOneList/ExchangeRateOneList';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import { ExchangeRateProps } from './models';

import styles from './ExchangeRate.module.scss';

const ExchangeRate: React.FC<ExchangeRateProps> = ({ content, fullList, pageTitle, titleHome }) => {
  type Tab = 'list' | 'oneList' | 'convert';
  const [active, setActive] = useState<Tab>('list');
  const [xmlDate, setXmlDate] = useState<string>(
    dayjs(fullList.dates[0].date).format('YYYY-MM-DD'),
  );
  const locale = useLocale();
  const t = useTranslations();
  const handleChange = (category: Tab) => setActive(category);

  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: pageTitle,
    },
  ];

  return (
    <div className={`${styles.exchangeRateContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.exchangeRateHead}>
        <h1 className={styles.title}>{pageTitle}</h1>
        <Print />
      </div>
      <div className={`${styles.exchangeRateMain} print-area`}>
        <div className={styles.exchangeRateContent}>
          <p>{content.text}</p>
        </div>
        <div className={styles.exchangeRateXML}>
          <p>{t('currency_xml_link_title')}:</p>
          <Link href={`/${locale}${ROUTES.exchangeRates}/${xmlDate}.xml`} target="_blank">
            {`${window.location.origin}/${locale}${ROUTES.exchangeRates}/${xmlDate}.xml`}
          </Link>
        </div>
        <div className={styles.exchangeRateTabs}>
          <button
            className={`${styles.tabBtn} ${active === 'list' ? styles.active : ''}`}
            onClick={() => handleChange('list')}
            type="button"
          >
            {t('full_list')}
          </button>
          <button
            className={`${styles.tabBtn} ${active === 'oneList' ? styles.active : ''}`}
            onClick={() => handleChange('oneList')}
            type="button"
          >
            {t('one_exchange_rate')}
          </button>
          <button
            className={`${styles.tabBtn} ${active === 'convert' ? styles.active : ''}`}
            onClick={() => handleChange('convert')}
            type="button"
          >
            {t('currency_converter')}
          </button>
        </div>
        {active === 'list' && <ExchangeRateList list={fullList} onDateChange={setXmlDate} />}

        {active === 'oneList' && <ExchangeRateOneList currencies={content.currency} />}

        {active === 'convert' && <ExchangeRateConverter currencies={content.currency} />}
      </div>
    </div>
  );
};

export default ExchangeRate;
