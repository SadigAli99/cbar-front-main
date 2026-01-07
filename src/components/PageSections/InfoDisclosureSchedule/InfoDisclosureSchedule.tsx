'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Select } from 'antd';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';

import { InfoScheduleProps, InfoTableInterface } from './models';

import styles from './InfoDisclosureSchedule.module.scss';

const InfoDisclosureSchedule: React.FC<InfoScheduleProps> = ({ data, pageTitle, titleHome }) => {
  const [category, setCategory] = useState<string | null>(null);
  const [content, setContent] = useState<string | null>(null);
  const [frequency, setFrequency] = useState<string | null>(null);
  const [deadline, setDeadline] = useState<string | null>(null);

  const [filters, setFilters] = useState<{
    category: string | null;
    content: string | null;
    frequency: string | null;
    deadline: string | null;
  }>({
    category: null,
    content: null,
    frequency: null,
    deadline: null,
  });

  const getOptions = (field: keyof InfoTableInterface) => {
    return [...new Set(data.tableData.map((d) => d[field]))].map((val) => ({
      label: val,
      value: val,
    }));
  };

  const t = useTranslations();

  const handleSearch = () => {
    setFilters({ category, content, frequency, deadline });
  };

  const filteredData = data.tableData.filter((item) => {
    return (
      (!filters.category || item.category === filters.category) &&
      (!filters.content || item.content === filters.content) &&
      (!filters.frequency || item.frequency === filters.frequency) &&
      (!filters.deadline || item.deadline === filters.deadline)
    );
  });

  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: pageTitle,
    },
  ];

  return (
    <div className={`${styles.infoScheduleContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.infoScheduleHead}>
        <h1 className={styles.title}>{pageTitle}</h1>
        <Print />
      </div>
      <div className={styles.infoScheduleMain}>
        <h2 className={styles.smallTitle}>{t('website_info_structure')}</h2>
        <div className={styles.filters}>
          <Select
            allowClear
            placeholder={t('category')}
            options={getOptions('category')}
            onChange={setCategory}
          />
          <Select
            allowClear
            placeholder={t('content')}
            options={getOptions('content')}
            onChange={setContent}
            style={{ minWidth: 250 }}
          />
          <Select
            allowClear
            placeholder={t('periodicity')}
            options={getOptions('frequency')}
            onChange={setFrequency}
          />
          <Select
            allowClear
            placeholder={t('submission_period')}
            options={getOptions('deadline')}
            onChange={setDeadline}
            style={{ minWidth: 250 }}
          />
          <button className={styles.searchBtn} onClick={handleSearch}>
            <p>{t('search')}</p>
            <img src="/icons/search-white.svg" alt="" />
          </button>
        </div>
        <div className={`${styles.infoScheduleTables} print-area`}>
          <div className={styles['table-wrapper']}>
            <table>
              <thead>
                <tr>
                  <th>{t('category')}</th>
                  <th>{t('content')}</th>
                  <th>{t('periodicity')}</th>
                  <th>{t('submission_period')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item) => (
                  <tr key={item.id}>
                    <td>{item.category}</td>
                    <td>{item.content}</td>
                    <td>{item.frequency}</td>
                    <td>{item.deadline}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.graphicTable}>
            <div dangerouslySetInnerHTML={{ __html: data.graphicTable }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoDisclosureSchedule;
