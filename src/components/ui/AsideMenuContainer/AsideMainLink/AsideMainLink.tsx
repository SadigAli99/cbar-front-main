'use client';

import React from 'react';

import { Link } from '@/i18n/navigation';

import type { AsideMainLinkProps } from './models';

import styles from './AsideMainLink.module.scss';

const AsideMainLink: React.FC<AsideMainLinkProps> = ({ item, isActive, onHover }) => {
  return (
    <li className={styles.linkLi}>
      <Link
        href={item.url ? item.url : ''}
        className={`${styles.asideMainLink} ${isActive ? styles.active : ''}`}
        onMouseEnter={onHover}
      >
        {item.title}
        {item.children && <img src="/icons/arrowRightBlue.svg" alt="" />}
      </Link>
    </li>
  );
};

export default AsideMainLink;
