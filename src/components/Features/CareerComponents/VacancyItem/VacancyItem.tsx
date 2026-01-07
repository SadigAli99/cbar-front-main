'use client';

import React from 'react';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';
import { ROUTES } from '@/lib/routes';

import { VacancyItemInterface } from './models';

import styles from './VacancyItem.module.scss';

const VacancyItem: React.FC<{ vacancy: VacancyItemInterface }> = ({ vacancy }) => {
  const t = useTranslations();
  return (
    <div className={styles['vacancy-item']}>
      <div className={styles['item-main']}>
        <h2 className={styles['vacancyName']}>{vacancy.vacancyName}</h2>
        <p className={styles['deadline']}>
          {t('expiration_date')}: {vacancy.deadline}
        </p>
      </div>
      <Link href={`${ROUTES.vacancies}/${vacancy.slug}`} className={styles['goDetailVacancy']}>
        {t('apply')}
        <img src="/icons/arrowRightWhite.svg" alt="" />
      </Link>
    </div>
  );
};

export default VacancyItem;
