import React from 'react';
import { getLocale } from 'next-intl/server';

import { getTranslations } from '@/lib/getTranslations';

// import DateFilter from '@/components/ui/DateFilter/DateFilter';
import { PeriodAccumulatedIncreasingAZIR } from './module';

import styles from './PeriodIncreaseAZIRInterest.module.scss';

const PeriodIncreaseAZIRInterest: React.FC<{ data: PeriodAccumulatedIncreasingAZIR }> = async ({
  data,
}) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={styles.periodIncreaseAzirInteres}>
      {/* <DateFilter /> */}
      <a
        href={data?.fileUrl}
        className={styles.downloadFile}
        target="_blank"
        download={true}
        rel="noreferrer"
      >
        <img src="/icons/fileDownloadBlue.svg" alt="" />
      </a>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{translate.date}</th>
              <th>{translate.tfai}</th>
            </tr>
          </thead>
          <tbody>
            {data.data.map((item) => {
              return (
                <tr key={item.id}>
                  <td>{item.date}</td>
                  <td>{item.value}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PeriodIncreaseAZIRInterest;
