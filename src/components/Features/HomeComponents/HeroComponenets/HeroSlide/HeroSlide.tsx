'use client';

import React from 'react';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/autoplay';

import ExchangeRate from '../ExchangeRate/ExchangeRate';
import Indicators from '../Indicators/Indicators';
import Inflation from '../Inflation/Inflation';
import PercentageCorridor from '../PercentageCorridor/PercentageCorridor';

import { HeroSlideInterface } from './models';

import styles from './HeroSlide.module.scss';

const HeroSlide: React.FC<{ slideData: HeroSlideInterface }> = ({ slideData }) => {
  const slides = [
    {
      id: 'exchange',
      component: <ExchangeRate exchangeRate={slideData.exchangeRate} />,
    },
    {
      id: 'percentage',
      component: <PercentageCorridor percentageCorridorData={slideData.percentageCorridor} />,
    },
    {
      id: 'inflation',
      component: <Inflation inflationData={slideData.inflation} />,
    },
    {
      id: 'monetary',
      component: (
        <Indicators indicatorData={slideData.monetary} route="official-currency-reserves" />
      ),
    },
    {
      id: 'banking',
      component: <Indicators indicatorData={slideData.bankingSector} route="bank-sector" />,
    },
  ];

  return (
    slides &&
    slides.length > 0 && (
      <div className={styles['heroSlide-container']}>
        <Swiper
          modules={[Autoplay]}
          autoplay={{
            delay: 3000,
            pauseOnMouseEnter: true,
            disableOnInteraction: false,
          }}
          speed={1800}
          loop={true}
          className={styles['heroSlide']}
          slidesPerView="auto"
          spaceBetween={24}
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id} className={styles.heroSlideBox}>
              {slide.component}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    )
  );
};

export default HeroSlide;
