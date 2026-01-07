'use client';
import React from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Select, type SelectProps } from 'antd';

import { yearCirculationData } from '@/assets/mockdata/nationalBankNotesData';
import { YearCirculationInterface } from '@/components/Features/NationalCurrenciesComponents/YearlyCashCirculation/models';
import YearlyCashCirculation from '@/components/Features/NationalCurrenciesComponents/YearlyCashCirculation/YearlyCashCirculation';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import CashTurnoverChart from '../../../Features/NationalCurrenciesComponents/CashTurnoverChart/CashTurnoverChart';

import { CashCirculationProps } from './models';

import styles from './CashCirculation.module.scss';

const CashCirculation: React.FC<CashCirculationProps> = ({
  data,
  breadCrumb,
  titleHome,
  pageTitle,
}) => {
  const yearly: YearCirculationInterface = yearCirculationData;
  const handleChange: SelectProps['onChange'] = (value, option) => {
    console.log('selected', value, option);
  };
  const moneyModul = breadCrumb.find((item) => item.url === ROUTES.currencyCirculation);
  const t = useTranslations();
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
      title: pageTitle,
    },
  ];
  return (
    <div className={`${styles['cashCirculation-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['cashCirculation-head']}>
        <h1 className={styles['title']}>{pageTitle}</h1>
        <Print />
      </div>
      <div className={`${styles['cashCirculation-main']} print-area`}>
        <div className={styles.allTimeCirculation}>
          <h2 className={styles.smallTitle}>{data.title}</h2>
          <div className={styles.allTimeCirculationChart}>
            <CashTurnoverChart data={data.allCirculation} />
          </div>
          <a
            href={data.fileUrl}
            target="_blank"
            download={true}
            className={styles.downloadFile}
            rel="noreferrer"
          >
            {t('download')}
            <img src="/icons/fileDownloadBlue.svg" alt="" />
          </a>
        </div>
        <div className={styles.turnoverByYear}>
          <h2 className={styles.smallTitle}>{t('cash_circulation_by_year')}</h2>
          <Select
            allowClear
            placeholder={t('select_year')}
            onChange={handleChange}
            options={data.years.map((c) => ({
              label: c,
              value: c,
            }))}
          />
          <YearlyCashCirculation yearlyData={yearly} />
        </div>
      </div>
    </div>
  );
};

export default CashCirculation;
