import React from 'react';

import type { FaqItemProps } from './models';

import styles from './FaqItem.module.scss';

const FaqItem: React.FC<FaqItemProps> = ({ faqItemData, index }) => {
  return (
    <div className={styles['faqItem']}>
      <h2 className={styles['faqItem-title']}>
        {index}. {faqItemData.title}
      </h2>
      <div
        className={styles['content']}
        dangerouslySetInnerHTML={{ __html: faqItemData.description }}
      />
    </div>
  );
};

export default FaqItem;
