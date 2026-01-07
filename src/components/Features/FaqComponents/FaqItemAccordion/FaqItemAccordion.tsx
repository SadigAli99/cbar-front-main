'use client';
import React, { useState } from 'react';

import { FaqItemAccordionInterface } from './models';

import styles from './FaqItemAccordion.module.scss';

const FaqItemAccordion: React.FC<{ item: FaqItemAccordionInterface }> = ({ item }) => {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className={`${styles.faqAcc} ${isActive ? styles.active : ''}`}>
      <button
        className={styles.faqAccQuestion}
        type="button"
        onClick={() => setIsActive(!isActive)}
      >
        <p>{item.title}</p>
        <img src="/icons/arrowDownBlue2.svg" alt="" />
      </button>
      <div className={styles.faqAccAnswer}>
        <div
          className={styles.accDetailTxt}
          dangerouslySetInnerHTML={{ __html: item.description }}
        />
      </div>
    </div>
  );
};

export default FaqItemAccordion;
