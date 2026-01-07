import React from 'react';
import Image from 'next/image';

import { ReportsItemInterface } from './models';

import styles from './DocumentReportsItem.module.scss';

const DocumentReportsItem: React.FC<{ data: ReportsItemInterface }> = ({ data }) => {
  return (
    <a href={data.fileUrl ? data.fileUrl : data.url} className={styles['box']}>
      <div className={styles['icon']}>
        <Image src={data.icon} alt="" width={28} height={28} unoptimized />
      </div>
      <h3>{data.title}</h3>
      {data?.text && (
        <div className={styles['short-desc']} dangerouslySetInnerHTML={{ __html: data.text }} />
      )}
    </a>
  );
};

export default DocumentReportsItem;
