import React from 'react';

import { AZIRInfo } from './models';

import styles from './AZIRInfoTable.module.scss';

const AZIRInfoTable: React.FC<{ data: AZIRInfo }> = ({ data }) => {
  return (
    <div className={styles.infoTableWrapper}>
      <h3 className={styles.azirInfoTableTitle}>{data.title}</h3>
      <table className={styles.table}>
        <tbody>
          {data.infos.map((item) => (
            <tr key={item.id}>
              <td>{item.label}</td>
              <td>{item.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AZIRInfoTable;
