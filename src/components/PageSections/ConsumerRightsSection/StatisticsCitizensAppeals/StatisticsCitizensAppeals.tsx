'use client';
import React, { useEffect } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ConfigProvider, DatePicker, Select, type SelectProps } from 'antd';
import azAZ from 'antd/locale/az_AZ';
import enUS from 'antd/locale/en_US';
import dayjs from 'dayjs';

import AppealsTable from '@/components/Features/ConsumerRightsComponents/AppealsTable/AppealsTable';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import 'dayjs/locale/az';
import 'dayjs/locale/en';

import { StatisticsCitizensAppealsProps } from './models';

import './Override.scss';
import styles from './StatisticsCitizensAppeals.module.scss';

const StatisticsCitizensAppeals: React.FC<StatisticsCitizensAppealsProps> = ({
  data,
  breadCrumb,
  pageTitle,
  titleHome,
}) => {
  const handleChange: SelectProps['onChange'] = (value, option) => {
    console.log('selected', value, option);
  };

  const locale = useLocale();
  const antdLocale = locale === 'az' ? azAZ : enUS;

  useEffect(() => {
    dayjs.locale(locale === 'az' ? 'az' : 'en');
  }, [locale]);

  const consumerRightsModul = breadCrumb.find((item) => item.url === ROUTES.consumerRights);
  const t = useTranslations();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: consumerRightsModul?.url ? (
        <Link href={consumerRightsModul.url}>{consumerRightsModul.title}</Link>
      ) : (
        consumerRightsModul?.title
      ),
      menu: consumerRightsModul?.children
        ? {
            items: consumerRightsModul.children.map((child) => ({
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
    <div className={`${styles['citizensAppeals-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['citizensAppeals-head']}>
        <h1 className={styles.title}>{pageTitle}</h1>
        <Print />
      </div>

      <div className={styles.appealsFilter}>
        <div className={styles.filterItems}>
          <Select
            allowClear
            placeholder={t('all')}
            onChange={handleChange}
            options={data.categories.map((cat) => ({
              label: cat.title,
              value: cat.id,
            }))}
          />
          <ConfigProvider locale={antdLocale}>
            <div className={styles.dateInput}>
              <div className={styles.calenderIcon}>
                <img src="/icons/calendarGray.svg" alt="" />
              </div>
              <DatePicker placeholder={t('start_date')} format="DD.MM.YYYY" suffixIcon={null} />
            </div>

            <div className={styles.dateInput}>
              <div className={styles.calenderIcon}>
                <img src="/icons/calendarGray.svg" alt="" />
              </div>
              <DatePicker placeholder={t('end_date')} format="DD.MM.YYYY" suffixIcon={null} />
            </div>
          </ConfigProvider>
        </div>

        <button className={styles.searchBtn}>
          <p>{t('search')}</p>
          <img src="/icons/search-white.svg" alt="search" />
        </button>
      </div>
      <div className={`${styles['citizensAppeals-main']} print-area`}>
        {data.statistics && data.statistics.length > 0 && (
          <div className={styles.citizensAppealsTables}>
            {data.statistics.map((table) => (
              <AppealsTable data={table} key={table.id} />
            ))}
          </div>
        )}
        {data.infographicsFiles && data.infographicsFiles.length > 0 && (
          <div className={styles['infographics-container']}>
            <h2 className={styles.sectionTitle}>{t('infographics')}</h2>
            <div className={styles.infographics}>
              <div className={styles['files']}>
                {data.infographicsFiles.map((file) => (
                  <FileCard fileData={file} key={file.id} />
                ))}
              </div>
              <MobileFileCards data={data.infographicsFiles} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatisticsCitizensAppeals;
