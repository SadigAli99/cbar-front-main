'use client';
import React from 'react';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/autoplay';

import FileCard from '../FileCard/FileCard';

import type { MobileFileCard } from './models';

import styles from './MobileFileCards.module.scss';

const MobileFileCards: React.FC<MobileFileCard> = ({ data }) => {
  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{ delay: 2000 }}
      loop
      speed={1800}
      className={styles['mobile-filecard-slide']}
      slidesPerView="auto"
      spaceBetween={32}
    >
      {data.map((dataItem) => (
        <SwiperSlide key={dataItem.id} className={styles.slideItem}>
          <FileCard fileData={dataItem} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default MobileFileCards;
