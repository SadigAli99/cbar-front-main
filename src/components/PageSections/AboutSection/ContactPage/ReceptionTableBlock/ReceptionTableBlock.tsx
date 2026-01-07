import React from 'react';
import { getLocale } from 'next-intl/server';

import { getTranslations } from '@/lib/getTranslations';

import styles from './ReceptionTableBlock.module.scss';

const ReceptionTableBlock: React.FC<{ reception: string; fileSize: string }> = async ({
  reception,
  fileSize,
}) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <a href={reception} className={styles.receptionTableBlock}>
      <div className={styles.pdfIcon}>
        <img src="/icons/pdf.svg" alt="" />
      </div>

      <div className={styles.linkBody}>
        <h2 className={styles.pdfTitle}>{translate.reception_table}</h2>
        <p className={styles.pdfCapacity}>{fileSize}</p>
      </div>

      <div className={styles.icon}>
        <img src="/icons/directionBlue.svg" alt="" />
      </div>
    </a>
  );
};

export default ReceptionTableBlock;
