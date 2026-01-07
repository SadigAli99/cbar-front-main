import React from 'react';
import { getLocale } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import { getTranslations } from '@/lib/getTranslations';

import { LeaderDetailInterface } from '../LeaderDetail/models';

import styles from './LeaderLinks.module.scss';

const LeaderLinks: React.FC<{ data: LeaderDetailInterface; slug: string }> = async ({
  data,
  slug,
}) => {
  const others = data.otherDirectors
    ? data.otherDirectors
    : data.otherManager
      ? data.otherManager
      : '';
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={styles.leaderDetailLinks}>
      <div className={styles.linkBox}>
        <h2 className={styles.boxTitle}>{translate.chairman}</h2>
        <div className={styles.linkList}>
          <Link
            href={`/about/management-board/${data.chairman.slug}`}
            className={`${styles.linkItem} ${styles.active}`}
          >
            {data.chairman.fullName}
          </Link>
        </div>
      </div>

      {others && others.length > 0 && (
        <div className={styles.linkBox}>
          <h2 className={styles.boxTitle}>
            {data.director.type === 1 || data.director.type === 2
              ? translate.vice_chairmen
              : translate.leadership}
          </h2>
          <div className={styles.linkList}>
            {others.map((item) => (
              <Link
                key={item.id}
                href={`/about/${
                  data.director.type === 1 || data.director.type === 2
                    ? 'management-board'
                    : 'leadership'
                }/${item.slug}`}
                className={`${styles.linkItem} ${slug === item.slug ? styles.active : ''}`}
              >
                {item.fullName}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LeaderLinks;
