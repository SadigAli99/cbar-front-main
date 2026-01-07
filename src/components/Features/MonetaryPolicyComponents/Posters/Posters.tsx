import React from 'react';
import Image from 'next/image';
import { getLocale } from 'next-intl/server';

import { getTranslations } from '@/lib/getTranslations';

import { PosterItem } from './models';

import styles from './Posters.module.scss';

const Posters: React.FC<{ posterData: PosterItem[] }> = async ({ posterData }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    posterData &&
    posterData.length > 0 && (
      <div className={styles['posters-container']}>
        <h2 className={styles.smallTitle}>{translate.posters}</h2>
        <div className={styles.posters}>
          {posterData.map((poster) => (
            <div key={poster.id} className={styles.posterItem}>
              <Image width={288} height={356} src={poster.image} alt="" />
            </div>
          ))}
        </div>
      </div>
    )
  );
};

export default Posters;
