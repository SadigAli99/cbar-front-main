'use client';

import React from 'react';
import { useLocale, useTranslations } from 'next-intl';

import BankNoteBox from '../BankNoteBox/BankNoteBox';
import BankNoteChart from '../BankNoteChart/BankNoteChart';

import { BankNotes } from './models';

import styles from './CentralBankNotes.module.scss';

const CentralBankNotes: React.FC<{ data: BankNotes }> = ({ data }) => {
  const { time, items, diagramData } = data;
  const locale = useLocale();
  const t = useTranslations();

  return (
    <div className={styles['centralBankNotes-container']}>
      <div className={styles['notes']}>
        <div className={styles['note-time']}>
          {locale === 'az' ? (
            <p>
              {time} {t('tarixine')}
            </p>
          ) : (
            <p>
              {t('tarixine')} {time}
            </p>
          )}
        </div>

        <div className={styles['note-boxes']}>
          {items.map((item) => (
            <BankNoteBox noteData={item} key={item.id} />
          ))}
        </div>
      </div>
      <BankNoteChart data={diagramData} />
    </div>
  );
};

export default CentralBankNotes;
