'use client';

import React, { useState } from 'react';
import Link from 'next/link';

import { MenuItem } from '@/lib/getHeaderData';

import styles from './SitemapAccordion.module.scss';

const SitemapAccordion: React.FC<{ acc: MenuItem }> = ({ acc }) => {
  const [isOpen, setIsOpen] = useState(false);

  const hasChildren = acc.children && acc.children.length > 0;

  return (
    <div className={`${styles.accordion} ${isOpen ? styles.active : ''}`}>
      <div className={styles['accordion-header']}>
        <Link href={acc.url ?? '#'} className={styles['accordion-header-link']}>
          {acc.title}
        </Link>

        {hasChildren && (
          <button onClick={() => setIsOpen(!isOpen)} className={styles.accordionBtn} type="button">
            {isOpen ? (
              <img src="/icons/minusBlack.svg" alt="" />
            ) : (
              <img src="/icons/plusBlack.svg" alt="" />
            )}
          </button>
        )}
      </div>

      {isOpen && hasChildren && (
        <div className={styles['accordion-body']}>
          {acc.children!.map((child) => (
            <SitemapAccordion key={child.id ?? child.title} acc={child} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SitemapAccordion;
