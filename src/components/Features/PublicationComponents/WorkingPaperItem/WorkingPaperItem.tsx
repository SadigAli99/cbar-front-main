import React from 'react';
import { getLocale } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import { ArticleItem } from './models';

import styles from './WorkingPaperItem.module.scss';

const WorkingPaperItem: React.FC<{ item: ArticleItem[] }> = async ({ item }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={styles.workingPaperItem}>
      {item &&
        item.length > 0 &&
        item.map((article) => (
          <Link
            href={`/${ROUTES.workingPaperSeries}/${article.slug}`}
            className={styles.articleItem}
            key={article.id}
          >
            <h3 className={styles['article-title']}>{article.title}</h3>
            <p className={styles['article-subTitle']}>{article.subTitle}</p>
            <p className={styles.more}>
              {translate.more}
              <img src="/icons/arrowRightBlue2.svg" alt="" />
            </p>
          </Link>
        ))}
    </div>
  );
};

export default WorkingPaperItem;
