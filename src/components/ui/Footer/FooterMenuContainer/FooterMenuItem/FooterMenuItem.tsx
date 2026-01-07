'use client';

import React from 'react';

import { Link } from '@/i18n/navigation';

import { FooterLinkProps } from './models';

import styles from './FooterMenuItem.module.scss';

const FooterMenuItem: React.FC<FooterLinkProps> = ({ data, activeId, setActiveId }) => {
  const isActive = activeId === data.id;

  const toggleActive = () => {
    if (isActive) {
      setActiveId(null);
    } else {
      setActiveId(data.id);
    }
  };

  return (
    <div className={`${styles['dropBox']} ${isActive ? styles['active'] : ''}`}>
      <button className={styles['box-head']} onClick={toggleActive}>
        <img src="/icons/arrowRightGold.svg" alt="" />
        <h2>{data.title}</h2>
      </button>
      <div className={styles['links']}>
        {data.children &&
          data.children.length > 0 &&
          data.children.map(({ id, title, url }) => (
            <Link key={id} href={url ? url : ''} className={styles['linkItem']}>
              {title}
            </Link>
          ))}
      </div>
    </div>
  );
};

export default FooterMenuItem;
