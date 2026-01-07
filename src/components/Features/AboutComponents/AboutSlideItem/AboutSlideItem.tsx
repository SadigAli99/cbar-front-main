'use client';

import React from 'react';

import { AboutSlideItemInterface } from './models';

import styles from './AboutSlideItem.module.scss';

const AboutSlideItem: React.FC<{ slideItemData: AboutSlideItemInterface }> = ({
  slideItemData,
}) => {
  return (
    <div className={styles['aboutSlideItem']}>
      {slideItemData.fullName && <h3 className={styles['box-title']}>{slideItemData.fullName}</h3>}
      {slideItemData.year && <h3 className={styles['box-year']}>{slideItemData.year}</h3>}
      <div className={styles['item-body']}>
        {slideItemData.date && <p>{slideItemData.date}</p>}
        <div dangerouslySetInnerHTML={{ __html: slideItemData.text }} />
      </div>
    </div>
  );
};

export default AboutSlideItem;
