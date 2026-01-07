import React from 'react';

import { DesicionTableSection } from './models';

import styles from './DesicionTable.module.scss';

const DesicionTable: React.FC<{ tableData: DesicionTableSection }> = ({ tableData }) => {
  return (
    <div className={styles.desicionTableContainer}>
      <h2 className={styles.smallTitle}>{tableData.title}</h2>
      {tableData.table && (
        <div className={styles.desicionTable}>
          <div dangerouslySetInnerHTML={{ __html: tableData.table }} />
        </div>
      )}
    </div>
  );
};

export default DesicionTable;
