'use client';
import React from 'react';

import SubMenu from '../SubMenu/SubMenu';

import type { AsideRightPanelProps } from './models';

import styles from './AsideRightPanel.module.scss';

const AsideRightPanel: React.FC<AsideRightPanelProps> = ({
  activeItem,
  expandedMap,
  toggleExpand,
}) => {
  if (!activeItem?.children) return null;

  return (
    <ul className={styles['asideMenu-right']}>
      <SubMenu
        items={activeItem.children}
        depth={0}
        expandedMap={expandedMap}
        toggleExpand={toggleExpand}
      />
    </ul>
  );
};

export default AsideRightPanel;
