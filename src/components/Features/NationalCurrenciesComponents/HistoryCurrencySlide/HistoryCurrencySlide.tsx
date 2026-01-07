import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';

import HistoryCurrencyCart from '../HistoryCurrencyCart/HistoryCurrencyCart';
import { HistoryCurrencyCartInterface } from '../HistoryCurrencyCart/models';

import styles from './HistoryCurrencySlide.module.scss';

const HistoryCurrencySlide: React.FC<{ slides: HistoryCurrencyCartInterface[] }> = ({ slides }) => {
  return (
    <Swiper loop={false} spaceBetween={16} slidesPerView="auto" className={styles.historyCartSlide}>
      {slides.map((slide) => (
        <SwiperSlide key={slide.id} className={styles.slideItem}>
          <HistoryCurrencyCart data={slide} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HistoryCurrencySlide;
