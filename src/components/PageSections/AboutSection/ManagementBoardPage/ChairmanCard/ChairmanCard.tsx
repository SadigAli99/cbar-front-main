import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import { Chairman } from './models';

import styles from './ChairmanCard.module.scss';

const ChairmanCard = async ({ chairman }: { chairman: Chairman[] }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={styles.managementBoardChairman}>
      <div className={styles.managementBoardHead}>
        <h2>{translate.chairman}</h2>
        <div className={styles.line}></div>
      </div>

      {chairman?.length > 0 &&
        chairman.map((chairmanItem) => (
          <Link
            key={chairmanItem.id}
            href={ROUTES.management.detail(chairmanItem.slug)}
            className={styles.chairman}
          >
            <div className={styles.chairmanImg}>
              <Image
                src={chairmanItem.image}
                alt={chairmanItem.fullName}
                width={288}
                height={300}
              />
            </div>
            <div className={styles.chairmanBody}>
              <h3 className={styles.chairmanFullName}>{chairmanItem.fullName}</h3>
              <p className={styles.chairmanPosition}>{chairmanItem.position}</p>
            </div>
          </Link>
        ))}
    </div>
  );
};

export default ChairmanCard;
