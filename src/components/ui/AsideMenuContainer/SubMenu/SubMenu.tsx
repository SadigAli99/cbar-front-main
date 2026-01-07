'use client';

import React from 'react';

import SubMenuItem from '../SubMenuItem/SubMenuItem';

import type { SubMenuProps } from './models';

const SubMenu: React.FC<SubMenuProps> = ({ items, depth, expandedMap, toggleExpand }) => {
  return (
    <>
      {items &&
        items.map((item) => (
          <SubMenuItem
            key={item.id}
            item={item}
            depth={depth}
            isExpanded={expandedMap[depth] === item.id}
            expandedMap={expandedMap}
            toggleExpand={toggleExpand}
          />
        ))}
    </>
  );
};

export default SubMenu;
