import React from 'react';
import Image from 'next/image';
import { getLocale } from 'next-intl/server';

import { getTranslations } from '@/lib/getTranslations';

import { DamagedMoneyInterface } from './models';

import styles from './DamagedMoneySample.module.scss';

const DamagedMoneySample: React.FC<{ data: DamagedMoneyInterface }> = async ({ data }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={styles.damagedMoneyCart}>
      <span>{translate.sample_image}</span>
      <div className={styles.cartImage}>
        <Image src={data.image} alt="" />
      </div>
      <div
        className={styles.cartDescription}
        dangerouslySetInnerHTML={{ __html: data.description }}
      />
    </div>
  );
};

export default DamagedMoneySample;
