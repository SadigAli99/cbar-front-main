'use client';
import React from 'react';
import Link from 'next/link';

import type { AnnounceInterface } from './models';

import styles from './AnnounceItem.module.scss';

const AnnounceItem: React.FC<{ data: AnnounceInterface }> = ({ data }) => {
  return (
    <div className={styles['announce-item']}>
      <p className={styles['date']}>{data.date}</p>
      <h2 className={styles['item-title']}>
        <Link href={`${data.slug}`}>{data.title}</Link>
      </h2>
      <Link href={`${data.slug}`} className={styles['more']}>
        <img src="/icons/arrowRightBlack.svg" alt="" />
      </Link>
    </div>
  );
};

export default AnnounceItem;
