'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Select } from 'antd';

import VacancyItem from '@/components/Features/CareerComponents/VacancyItem/VacancyItem';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Pagination from '@/components/ui/Pagination/Pagination';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import { VacancyProps } from './models';

import styles from './Vacancy.module.scss';

const Vacancy: React.FC<VacancyProps> = ({ data, breadCrumb, pageTitle, titleHome }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const handleChange = (value: string) => {
    console.log(`selected ${value}`);
  };

  const itemsPerPage = 4;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentDatas = data.slice(startIndex, startIndex + itemsPerPage);

  const t = useTranslations();

  const careerModul = breadCrumb.find((item) => item.url === ROUTES.career);

  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: careerModul?.url ? (
        <Link href={careerModul.url}>{careerModul.title}</Link>
      ) : (
        careerModul?.title
      ),
      menu: careerModul?.children
        ? {
            items: careerModul.children.map((child) => ({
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
    <div className={`${styles.vacancyContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.vacancyHead}>
        <h1 className={styles.title}>{pageTitle}</h1>
        <Print />
      </div>

      <div className={styles.vacancyFilter}>
        <div className={styles.filterItems}>
          <Select
            allowClear
            placeholder={t('published_date')}
            onChange={handleChange}
            options={[
              { value: '1', label: '31.07.2025' },
              { value: '2', label: '25.06.2025' },
              { value: '3', label: '05.05.2025' },
              { value: '3', label: '22.07.2025' },
            ]}
          />
          <Select
            allowClear
            placeholder={t('department')}
            onChange={handleChange}
            options={[
              { value: '1', label: 'Departament1' },
              { value: '2', label: 'Departament2' },
              { value: '3', label: 'Departament3' },
              { value: '3', label: 'Departament4' },
            ]}
          />
          <Select
            allowClear
            placeholder={t('division')}
            onChange={handleChange}
            options={[
              { value: '1', label: 'Şöbə1' },
              { value: '2', label: 'Şöbə2' },
              { value: '3', label: 'Şöbə3' },
              { value: '3', label: 'Şöbə4' },
            ]}
          />
          <Select
            allowClear
            placeholder={t('position')}
            onChange={handleChange}
            options={[
              { value: '1', label: 'Vəzifə1' },
              { value: '2', label: 'Vəzifə2' },
              { value: '3', label: 'Vəzifə3' },
              { value: '3', label: 'Vəzifə4' },
            ]}
          />
        </div>

        <button className={styles.searchVacancy}>
          <p>{t('search')}</p>
          <img src="/icons/search-white.svg" alt="" />
        </button>
      </div>

      {!!currentDatas.length && (
        <div className={`${styles.vacancies} print-area`}>
          {currentDatas.map((vacancy) => (
            <VacancyItem vacancy={vacancy} key={vacancy.id} />
          ))}
        </div>
      )}

      <Pagination currentPage={currentPage} onPageChange={setCurrentPage} />
    </div>
  );
};

export default Vacancy;
