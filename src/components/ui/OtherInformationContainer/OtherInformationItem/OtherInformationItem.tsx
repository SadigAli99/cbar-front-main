'use client';
import React from 'react';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

import { OtherInfoItem } from './models';

import styles from './OtherInformationItem.module.scss';

const OtherInformationItem: React.FC<{ data: OtherInfoItem }> = ({ data }) => {
  const t = useTranslations();

  return (
    <Link href={data.url} className={styles['otherInfoItem']}>
      <h3>{data.title}</h3>
      <div className={styles['more']}>
        <p>{t('more_details')}</p>
        <img src="/icons/arrowRightGreen.svg" alt="" />
      </div>
    </Link>
  );
};

export default OtherInformationItem;
