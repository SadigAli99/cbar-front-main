'use client';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';

import type { MobileTabInterface } from './models';

import styles from './MobileTabs.module.scss';

const MobileTabs: React.FC<MobileTabInterface> = ({ tabs, activeId, onTabClick }) => {
  return (
    <Swiper
      loop={false}
      spaceBetween={16}
      slidesPerView="auto"
      className={styles['mobileTabsSlide']}
    >
      {tabs.map((item) => (
        <SwiperSlide key={item.id} className={styles['slideItem']}>
          <button
            type="button"
            className={`${styles['tabItem']} ${activeId === item.id ? styles['active'] : ''}`}
            onClick={() => onTabClick(item.id)}
          >
            {item.title}
          </button>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default MobileTabs;
