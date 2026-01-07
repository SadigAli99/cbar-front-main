'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import NewsItem from '../NewsItem/NewsItem';

import type { FocusedNewsInterface } from './models';

import styles from './FocusedSection.module.scss';

const FocusedSection: React.FC<FocusedNewsInterface> = ({ focused, otherNews }) => {
  return (
    <div className={styles['focusedSection']}>
      {focused?.isFocused && (
        <div className={styles['topFocused']}>
          <div className={styles['topFocusedImage']}>
            {focused.image && (
              <Image
                src={focused?.image}
                alt={focused.imageAlt || ''}
                title={focused?.imageTitle}
                width={100}
                height={100}
                unoptimized
              />
            )}
          </div>
          <div className={styles['topFocused-body']}>
            <p className={styles['date']}>{focused.date}</p>
            <h2 className={styles['item-title']}>
              <Link href={`${focused.slug}`}>{focused.title}</Link>
            </h2>
            <Link href={`${focused.slug}`} className={styles['more']}>
              <img src="/icons/arrowRightBlue4.svg" alt="" />
            </Link>
          </div>
        </div>
      )}

      {otherNews && otherNews.length > 0 && (
        <div className={styles['otherNews']}>
          {otherNews.slice(-3).map((news) => (
            <NewsItem key={news.id} data={news} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FocusedSection;
