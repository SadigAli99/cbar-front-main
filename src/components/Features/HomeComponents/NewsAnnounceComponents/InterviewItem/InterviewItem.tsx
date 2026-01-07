'use client';
import React from 'react';

import type { InterviewInterface } from './models';

import styles from './InterviewItem.module.scss';

const InterviewItem: React.FC<{ data: InterviewInterface }> = ({ data }) => {
  return (
    <div className={styles['interview-item']}>
      <h2 className={styles['item-title']}>
        <a href={data.pdfFile} target="_blank" rel="noopener noreferrer">
          {data.title}
        </a>
      </h2>
      <a href={data.pdfFile} target="_blank" rel="noopener noreferrer" className={styles['more']}>
        <img src="/icons/arrowRightBlack.svg" alt="" />
      </a>
    </div>
  );
};

export default InterviewItem;
