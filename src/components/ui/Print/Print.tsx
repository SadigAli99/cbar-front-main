'use client';
import React from 'react';
import { useTranslations } from 'next-intl';

import styles from './Print.module.scss';

const Print = () => {
  const t = useTranslations();

  return (
    <button className={styles.printBtn} onClick={() => window.print()}>
      <p>{t('print')}</p>
      <img src="/icons/printIcon.svg" alt="Print Button" />
    </button>
  );
};

export default Print;
