'use client';
import React from 'react';
import Link from 'next/link';

import { SearchItemInterface } from './models';

import styles from './SearchItem.module.scss';

const SearchItem: React.FC<{ data: SearchItemInterface }> = ({ data }) => {
  return (
    <Link href={data.url} className={styles['result-item']}>
      <div className={styles.icon}>
        <img src="/icons/directionBlue.svg" alt="" />
      </div>
      <div className={styles['item-body']}>
        <h2 className={styles['item-title']}>{data.title}</h2>
        <p className={styles.description}>{data.description}</p>
      </div>
    </Link>
  );
};

export default SearchItem;
