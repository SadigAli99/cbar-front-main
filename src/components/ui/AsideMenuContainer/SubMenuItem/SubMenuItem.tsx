'use client';

import React from 'react';

import { Link } from '@/i18n/navigation';

import SubMenu from '../SubMenu/SubMenu';

import type { SubMenuItemProps } from './models';

import styles from './SubMenuItem.module.scss';

const SubMenuItem: React.FC<SubMenuItemProps> = ({
  item,
  depth,
  isExpanded,
  expandedMap,
  toggleExpand,
}) => {
  const hasChildren = Array.isArray(item.children) && item.children.length > 0;

  return (
    <li className={styles['listItem']}>
      <div className={`${styles['listItemMain']} ${isExpanded ? styles['active'] : ''}`}>
        <Link href={item.url ? item.url : ''}>{item.title}</Link>
        {hasChildren && (
          <button onClick={() => hasChildren && toggleExpand(depth, item.id)}>
            <img src="/icons/arrowRightBlue.svg" alt="" />
          </button>
        )}
      </div>

      {hasChildren && isExpanded && (
        <ul className={styles['listItemSub']}>
          <SubMenu
            items={item.children}
            depth={depth + 1}
            expandedMap={expandedMap}
            toggleExpand={toggleExpand}
          />
        </ul>
      )}
    </li>
  );
};

export default SubMenuItem;
