import React from 'react';

import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';

import { FileSectionInterface } from './models';

import styles from './FileSection.module.scss';

const FileSection: React.FC<{ data: FileSectionInterface }> = ({ data }) => {
  return (
    <div className={styles.fileSection}>
      {data.sectionTitle && <h2 className={styles.sectionTitle}>{data.sectionTitle}</h2>}
      {data?.files && data?.files.length > 0 && (
        <div className={styles['fileSection-files']}>
          <div className={styles['files']}>
            {data.files.map((file) => (
              <FileCard fileData={file} key={file.id} />
            ))}
          </div>
          <MobileFileCards data={data?.files} />
        </div>
      )}
    </div>
  );
};

export default FileSection;
