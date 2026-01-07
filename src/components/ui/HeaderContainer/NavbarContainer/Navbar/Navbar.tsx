'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

import { MenuItem } from '@/lib/getHeaderData';

import AsideMenu from '../../../AsideMenuContainer/AsideMenu/AsideMenu';
import DropMenuItem from '../../DropMenuItem/DropMenuItem';
import NavToggleButton from '../NavToggleButton/NavToggleButton';

import styles from './Navbar.module.scss';

type Props = {
  navbarLinksData: MenuItem[];
  asideMenuData: MenuItem[];
};

const Navbar: React.FC<Props> = ({ navbarLinksData, asideMenuData }) => {
  const [showAside, setShowAside] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const asideRef = useRef<HTMLDivElement | null>(null);

  const pathname = usePathname();

  useEffect(() => {
    setShowAside(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!showAside) return;
      const target = e.target as Node;
      if (
        navRef.current &&
        !navRef.current.contains(target) &&
        asideRef.current &&
        !asideRef.current.contains(target)
      ) {
        setShowAside(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showAside]);

  return (
    <>
      <nav ref={navRef} className={styles.navbar}>
        <div className={`${styles['nav-container']} p-lr`}>
          <NavToggleButton isOpen={showAside} onClick={() => setShowAside((prev) => !prev)} />
          <ul className={styles['navMenu']}>
            {navbarLinksData.map((menu) => (
              <DropMenuItem data={menu} key={menu.id} mobile={false} variant="navbar" />
            ))}
          </ul>
        </div>
      </nav>
      {showAside && (
        <div className={styles.asideMenuWrapper} ref={asideRef}>
          <AsideMenu asideMenu={asideMenuData} />
        </div>
      )}
    </>
  );
};

export default Navbar;
