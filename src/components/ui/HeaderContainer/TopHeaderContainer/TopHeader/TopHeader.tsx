'use client';

import React from 'react';

import { MenuItem } from '@/lib/getHeaderData';

import Language from '../../../Language/Language';
import Logo from '../../../Logo/Logo';
import DropMenuItem from '../../DropMenuItem/DropMenuItem';
import HamburgerButton from '../HamburgerButton/HamburgerButton';
import HeaderSearch from '../HeaderSearch/HeaderSearch';
import HotlineLink from '../HotlineLink/HotlineLink';

import styles from './TopHeader.module.scss';

type TopHeaderProps = {
  onHamburgerClick: () => void;
  isOpen: boolean;
  headerLinksData: MenuItem[];
  logo: string;
};

const TopHeader: React.FC<TopHeaderProps> = ({
  onHamburgerClick,
  isOpen,
  headerLinksData,
  logo,
}) => {
  return (
    <header className={`${styles['top-header']} p-lr`}>
      <Logo logo={logo} />
      <ul className={styles['header-links']}>
        {headerLinksData.map((menu) => (
          <DropMenuItem data={menu} key={menu.id} mobile={false} variant="header" />
        ))}
      </ul>
      <div className={styles['header-right']}>
        <HeaderSearch />
        <HotlineLink />
        <Language />
      </div>
      <HamburgerButton onClick={onHamburgerClick} isOpen={isOpen} />
    </header>
  );
};

export default TopHeader;
