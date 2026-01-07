import React from 'react';
import Link from 'next/link';

import { MenuItem } from '@/lib/getHeaderData';

import SitemapAccordion from '../SitemapAccordion/SitemapAccordion';

import styles from './SitemapItem.module.scss';

const SitemapItem: React.FC<{ item: MenuItem }> = ({ item }) => {
  const hasChildren = item.children && item.children.length > 0;
  const href = item.url ?? '#';

  return (
    <div className={styles.sitemapItem}>
      <Link href={href} className={styles.itemLink}>
        {item.title}
      </Link>
      {hasChildren && (
        <div className={styles['sitemapItem-subLinks']}>
          {item.children!.map((subItem) => (
            <SitemapAccordion key={subItem.id ?? subItem.title} acc={subItem} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SitemapItem;
