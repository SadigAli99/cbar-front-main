import React from 'react';

import { VacancyDetailContentInterface } from './models';

import styles from './DetailContent.module.scss';

const DetailContent: React.FC<{ content: VacancyDetailContentInterface }> = ({ content }) => {
  return (
    <div className={styles.detailContentItem}>
      <h2 className={styles.contentTitle}>{content.title}</h2>
      <div dangerouslySetInnerHTML={{ __html: content.description }} />
    </div>
  );
};

export default DetailContent;
