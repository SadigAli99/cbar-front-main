'use client';

import React, { useState } from 'react';

import { MenuItem } from '@/lib/getHeaderData';

import DropMenuItem from '../../DropMenuItem/DropMenuItem';

import styles from './MobileMenuPagesWrapper.module.scss';

const MobileMenuPagesWrapper: React.FC<{ data: MenuItem[] }> = ({ data }) => {
  const [openByDepth, setOpenByDepth] = useState<{ [depth: number]: number | null }>({});

  const handleOpen = (depth: number, id: number | null) => {
    setOpenByDepth((prev) => ({
      ...prev,
      [depth]: id,
    }));
  };

  return (
    <ul className={styles['mobileMenuPages']}>
      {data.map((menu) => (
        <DropMenuItem
          key={menu.id}
          data={menu}
          mobile={true}
          depth={0}
          openByDepth={openByDepth}
          onOpenChange={handleOpen}
          variant="mobile"
        />
      ))}
    </ul>
  );
};

export default MobileMenuPagesWrapper;
