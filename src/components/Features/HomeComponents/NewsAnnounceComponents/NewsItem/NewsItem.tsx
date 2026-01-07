'use client';

import React from 'react';
import Link from 'next/link';

import type { NewsInterface } from './models';

import styles from './NewsItem.module.scss';

const NewsItem: React.FC<{ data: NewsInterface }> = ({ data }) => {
  return (
    <div className={styles['news-item']}>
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

export default NewsItem;
