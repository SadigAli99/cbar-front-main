import React from 'react';

import type { DigitalPortalItemProps } from './models';

import styles from './DigitalPortalItem.module.scss';

const DigitalPortalItem: React.FC<DigitalPortalItemProps> = ({ data, index }) => {
  return (
    <a href={data.url} className={styles['digitalPortal-item']} key={data.id}>
      <span className={styles['count']}>0{index + 1}.</span>
      <h3>{data.title}</h3>
      <div className={styles['desc']}>
        <p>{data.text}</p>
      </div>
      <div className={styles['icon']}>
        <img src="/icons/directionBlue.svg" alt="" />
      </div>
    </a>
  );
};

export default DigitalPortalItem;
