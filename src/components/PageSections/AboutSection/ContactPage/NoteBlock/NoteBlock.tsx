import React from 'react';
import { getLocale } from 'next-intl/server';

import { getTranslations } from '@/lib/getTranslations';

import styles from './NoteBlock.module.scss';

const NoteBlock: React.FC<{ note: string }> = async ({ note }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={styles.note}>
      <h2 className={styles.noteTitle}>{translate.note}:</h2>
      <p className={styles.noteDescription}>{note}</p>
    </div>
  );
};

export default NoteBlock;
