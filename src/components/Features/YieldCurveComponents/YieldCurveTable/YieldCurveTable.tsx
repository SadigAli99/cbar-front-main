import React from 'react';

import { YieldCurveItem } from '../../HomeComponents/HomeStatisticsComponents/YieldCurveComponents/YieldCurveChart/models';

import styles from './YieldCurveTable.module.scss';

const YieldCurveTable: React.FC<{ item: YieldCurveItem }> = ({ item }) => {
  return (
    <div className={styles.yieldCurveTable}>
      <h3 className={styles.yieldCurveTableTitle}>Gəlirlilik %</h3>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Tarix</th>
              {item.values.map((v) => (
                <th key={v.maturity}>{v.maturity}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{item.date}</td>
              {item.values.map((v) => (
                <td key={v.maturity}>{v.yield}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default YieldCurveTable;
