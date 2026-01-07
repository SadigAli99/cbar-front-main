'use client';

import React from 'react';

import { NewsInterface } from '../NewsItem/models';
import NewsItem from '../NewsItem/NewsItem';

import styles from './NewsSection.module.scss';

const NewsSection: React.FC<{ data: NewsInterface[] }> = ({ data }) => {
  return (
    <div className={styles['newsSection']}>
      {data.map((news) => (
        <NewsItem data={news} key={news.id} />
      ))}
    </div>
  );
};

export default NewsSection;
