'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';

import { SocialMediaItem } from '@/components/ui/SocialMedia/models';
import { MenuItem } from '@/lib/getHeaderData';

import Language from '../../../Language/Language';
import SocialMedia from '../../../SocialMedia/SocialMedia';
import HeaderSearch from '../../TopHeaderContainer/HeaderSearch/HeaderSearch';
import HotlineLink from '../../TopHeaderContainer/HotlineLink/HotlineLink';
import MobileMenuPagesWrapper from '../MobileMenuPagesWrapper/MobileMenuPagesWrapper';

import styles from './MobileMenu.module.scss';

type Props = {
  showed: boolean;
  headerLinksData: MenuItem[];
  navbarLinksData: MenuItem[];
  asideMenuData: MenuItem[];
  socialMediaData: SocialMediaItem[];
};

const MobileMenu: React.FC<Props> = ({
  showed,
  headerLinksData,
  navbarLinksData,
  asideMenuData,
  socialMediaData,
}) => {
  const [activeTab, setActiveTab] = useState<'main' | 'other'>('main');
  const t = useTranslations();
  const mainPagesData = [...headerLinksData, ...navbarLinksData];
  const otherPagesData = asideMenuData;

  return (
    <div className={`${styles['mobileMenu-container']} p-lr ${showed ? styles['showed'] : ''}`}>
      <div className={styles['mobileMenu-head']}>
        <HeaderSearch />
        <Language />
      </div>

      <div className={styles['mobileMenu-tabs']}>
        <button
          className={`${styles['tab-item']} ${activeTab === 'main' ? styles['active'] : ''}`}
          type="button"
          onClick={() => setActiveTab('main')}
        >
          {t('main_pages')}
        </button>
        <button
          className={`${styles['tab-item']} ${activeTab === 'other' ? styles['active'] : ''}`}
          type="button"
          onClick={() => setActiveTab('other')}
        >
          {t('auxiliary_pages')}
        </button>
      </div>

      <div className={styles['mobileMenu-inner']}>
        {activeTab === 'main' && <MobileMenuPagesWrapper data={mainPagesData} />}
        {activeTab === 'other' && <MobileMenuPagesWrapper data={otherPagesData} />}
      </div>

      <div className={styles['mobileMenu-bottom']}>
        <HotlineLink />
        <SocialMedia socialMediaData={socialMediaData} />
      </div>
    </div>
  );
};

export default MobileMenu;
