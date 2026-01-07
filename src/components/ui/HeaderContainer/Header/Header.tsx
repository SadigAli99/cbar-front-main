'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

import MobileMenu from '../MobileMenuContainer/MobileMenu/MobileMenu';
import Navbar from '../NavbarContainer/Navbar/Navbar';
import TopHeader from '../TopHeaderContainer/TopHeader/TopHeader';

import { HeaderInterface } from './models';

import styles from './Header.module.scss';

const Header: React.FC<HeaderInterface> = ({
  headerLinksData,
  navbarLinksData,
  asideMenuData,
  logo,
  socialMediaData,
}) => {
  const pathname = usePathname();

  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    setMobileMenu(false);
  }, [pathname]);

  return (
    <>
      <div className={styles['header']}>
        <TopHeader
          onHamburgerClick={() => setMobileMenu((prev) => !prev)}
          isOpen={mobileMenu}
          headerLinksData={headerLinksData}
          logo={logo}
        />
        <Navbar navbarLinksData={navbarLinksData} asideMenuData={asideMenuData} />
      </div>

      {mobileMenu && (
        <MobileMenu
          showed={mobileMenu}
          headerLinksData={headerLinksData}
          navbarLinksData={navbarLinksData}
          asideMenuData={asideMenuData}
          socialMediaData={socialMediaData}
        />
      )}
    </>
  );
};

export default Header;
