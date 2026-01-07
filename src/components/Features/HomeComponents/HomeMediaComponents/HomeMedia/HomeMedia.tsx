'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

import HomePhotos from '../HomePhotosComponents/HomePhotos/HomePhotos';
import HomeVideos from '../HomeVideosComponents/HomeVideos/HomeVideos';

import { HomeMediaInterface, HomeMediaTab } from './models';

import styles from './HomeMedia.module.scss';

const HomeMedia: React.FC<HomeMediaInterface> = ({ photosData, videosData }) => {
  const [activeTab, setActiveTab] = useState<HomeMediaTab>('photo');
  const t = useTranslations();
  return (
    <div className={`${styles['home-media-container']} p-lr`}>
      <div className={styles['tab-btns']}>
        <button
          className={`${styles['tab-btn']} ${activeTab === 'photo' ? styles['active'] : ''}`}
          onClick={() => setActiveTab('photo')}
        >
          {t('pictures')}
        </button>
        <button
          className={`${styles['tab-btn']} ${activeTab === 'video' ? styles['active'] : ''}`}
          onClick={() => setActiveTab('video')}
        >
          {t('videos')}
        </button>
        <Link href={activeTab === 'photo' ? '/photos' : '/videos'} className={styles['more']}>
          {t('more')}
          <img src="/icons/arrowRightBlue2.svg" alt="" />
        </Link>
      </div>

      {activeTab === 'photo' && <HomePhotos data={photosData} />}
      {activeTab === 'video' && <HomeVideos data={videosData} />}

      <Link href={activeTab === 'photo' ? '/photos' : '/videos'} className={styles['mobile_more']}>
        {t('more')}
        <img src="/icons/arrowRightWhite.svg" alt="" />
      </Link>
    </div>
  );
};

export default HomeMedia;
