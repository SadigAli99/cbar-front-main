import React from 'react';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import Print from '@/components/ui/Print/Print';

import type { GeneralLegalActInnerProps } from './models';

import styles from './GeneralLegalActsInner.module.scss';

const GeneralLegalActsInner: React.FC<GeneralLegalActInnerProps> = ({
  dataInner,
  breadcrumbItems,
  title,
}) => {
  return (
    <div className={`${styles['generaLegalActs-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['generaLegalActs-head']}>
        <h1 className={styles.title}>{title}</h1>
        <Print />
      </div>
      <div className={`${styles.generaLegalActsMain} print-area`}>
        {dataInner.note && (
          <div className={styles['note']}>
            <p>{dataInner.note}</p>
          </div>
        )}

        <div className={styles['file-cards']}>
          {dataInner.files.map((fileItem) => (
            <FileCard key={fileItem.id} fileData={fileItem} />
          ))}
        </div>
        <div className={styles.mobileFiles}>
          <MobileFileCards data={dataInner.files} />
        </div>
      </div>
    </div>
  );
};

export default GeneralLegalActsInner;
