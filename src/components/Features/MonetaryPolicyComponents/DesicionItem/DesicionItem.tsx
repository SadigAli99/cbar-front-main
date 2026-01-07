import React from 'react';
import { getLocale } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import { getTranslations } from '@/lib/getTranslations';

import { DesicionItemInterface } from './models';

import styles from './DesicionItem.module.scss';

const DesicionItem: React.FC<{ item: DesicionItemInterface[] }> = async ({ item }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={styles['desicionAccordion']}>
      {item &&
        item.length > 0 &&
        item.map((article) => (
          <Link href={article.slug} className={styles['desicionItem']} key={article.id}>
            <h3 className={styles['desicionItem-title']}>{article.title}</h3>
            <p className={styles['desicionItem-description']}>{article.description}</p>
            <p className={styles['more']}>
              {translate.more}
              <img src="/icons/arrowRightBlue2.svg" alt="" />
            </p>
          </Link>
        ))}
    </div>
  );
};

export default DesicionItem;
