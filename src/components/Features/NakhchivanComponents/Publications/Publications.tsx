import React from 'react';

import FileCard from '@/components/ui/FileCard/FileCard';
import { FileCardInterface } from '@/components/ui/FileCard/models';

import styles from './Publications.module.scss';

const Publications: React.FC<{ publicationData: FileCardInterface[] }> = ({ publicationData }) => {
  return (
    <div className={styles['publications-files']}>
      {publicationData &&
        publicationData.length > 0 &&
        publicationData.map((publiction) => <FileCard fileData={publiction} key={publiction.id} />)}
    </div>
  );
};

export default Publications;
