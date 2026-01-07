'use client';

import React from 'react';

import { Link } from '@/i18n/navigation';

import type { NoteItemProps } from './models';

import styles from './BankNoteBox.module.scss';

const BankNoteBox: React.FC<NoteItemProps> = ({ noteData }) => {
  return (
    <Link href={`/central-bank-notes/${noteData.slug}`} className={styles['note-box']}>
      <p>{noteData.desc}</p>
      <h3>{noteData.title}</h3>
    </Link>
  );
};

export default BankNoteBox;
