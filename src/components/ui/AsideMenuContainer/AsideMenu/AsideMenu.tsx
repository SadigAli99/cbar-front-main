'use client';

import React, { useState } from 'react';

import { MenuItem } from '@/lib/getHeaderData';

import AsideMainLink from '../AsideMainLink/AsideMainLink';
import AsideRightPanel from '../AsideRightPanel/AsideRightPanel';

import styles from './AsideMenu.module.scss';

const AsideMenu: React.FC<{ asideMenu: MenuItem[] }> = ({ asideMenu }) => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [expandedMap, setExpandedMap] = useState<{ [key: number]: number | null }>({});

  const toggleExpand = (depth: number, id: number) => {
    setExpandedMap((prev) => ({
      ...prev,
      [depth]: prev[depth] === id ? null : id,
    }));
  };

  const activeItem = asideMenu.find((item: MenuItem) => item.id === hoveredId);

  return (
    <div className={styles['asideMenu-container']}>
      <div className={styles['asideMenu']}>
        <ul className={styles['asideMenu-left']}>
          {asideMenu.map((item) => (
            <AsideMainLink
              key={item.id}
              item={item}
              isActive={hoveredId === item.id}
              onHover={() => setHoveredId(item.id)}
            />
          ))}
        </ul>

        <div className={styles['line']} />

        <AsideRightPanel
          activeItem={activeItem}
          expandedMap={expandedMap}
          toggleExpand={toggleExpand}
        />
      </div>
    </div>
  );
};

export default AsideMenu;
