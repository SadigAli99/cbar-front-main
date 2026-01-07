import React from 'react';
import { getLocale } from 'next-intl/server';

import { getTranslations } from '@/lib/getTranslations';

import { YieldCurveParamsProps } from './models';

import styles from './YieldCurveParams.module.scss';

const YieldCurveParams: React.FC<YieldCurveParamsProps> = async ({ params, date }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={styles.yieldCurveParams}>
      <div className={styles.parametrBox}>
        <div className={styles.parametrItem}>
          <p>{translate.date}</p>
          <span>{date}</span>
        </div>
        <div className={styles.parametrItem}>
          <p>Beta0</p>
          <span>{params.beta0}</span>
        </div>
        <div className={styles.parametrItem}>
          <p>Beta1</p>
          <span>{params.beta1}</span>
        </div>
        <div className={styles.parametrItem}>
          <p>Beta2</p>
          <span>{params.beta2}</span>
        </div>
        <div className={styles.parametrItem}>
          <p>Lambda</p>
          <span>{params.lambda}</span>
        </div>
      </div>
      {params.fileUrl && (
        <a
          href={params.fileUrl}
          className={styles.downloadFile}
          target="_blank"
          download={true}
          rel="noreferrer"
        >
          {translate.upload_data}
          <img src="/icons/downWhite.svg" alt="" />
        </a>
      )}
    </div>
  );
};

export default YieldCurveParams;
