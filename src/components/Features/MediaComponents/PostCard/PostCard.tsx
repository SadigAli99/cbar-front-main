import React from 'react';
import Link from 'next/link';

import { ROUTES } from '@/lib/routes';

import { PostCardProps } from './models';

import styles from './PostCard.module.scss';

const PostCard: React.FC<PostCardProps> = ({ cardInfo, variant }) => {
  const innerUrl =
    variant === 'news'
      ? ROUTES.news.detail(cardInfo.slug)
      : variant === 'announcement'
        ? ROUTES.announcements.detail(cardInfo.slug)
        : '#';
  return (
    <Link href={innerUrl} className={styles.postCard}>
      <div className={styles['card-content']}>
        <p className={styles.time}>{cardInfo.date}</p>
        <h2 className={styles['post-title']}>{cardInfo.title}</h2>
        <p className={styles.description}>{cardInfo.description}</p>
      </div>
      <div className={styles.icon}>
        <img src="/icons/arrowRightBlue3.svg" alt="" />
      </div>
    </Link>
  );
};

export default PostCard;
