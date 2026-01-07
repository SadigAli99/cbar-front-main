'use client';

import React from 'react';
import Image from 'next/image';

import { ArticleItem } from './models';

import styles from './Articles.module.scss';

const Articles: React.FC<{ articles: ArticleItem[] }> = ({ articles }) => {
  return (
    <div className={styles.nakhcivanArticlesContainer}>
      <div className={styles.nakhcivanArticles}>
        {articles.map((article) => (
          <div className={styles.nakhcivanArticle} key={article.id}>
            <h2 className={styles['article-title']}>{article.title}</h2>
            <div className={styles.content} dangerouslySetInnerHTML={{ __html: article.content }} />
            {article.images && article.images.length > 0 && (
              <div className={styles['article-images']}>
                {article.images.map((articleImg) => (
                  <div className={styles['article-image']} key={articleImg.id}>
                    <Image src={articleImg.image} alt="" width={288} height={190} />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Articles;
