'use client';
import React, { useRef } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';

import { CoinMoneySlideInterface } from './models';

import styles from './CoinMoneySlide.module.scss';

const CoinMoneySlide: React.FC<{ data: CoinMoneySlideInterface[] }> = ({ data }) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const t = useTranslations();
  return (
    <div className={styles.coinMoneySlideContainer}>
      <div className={styles.coinMoneySlideHead}>
        <h2 className={styles.headTitle}>{t('coins')}</h2>
        <div className={styles['swiper-buttons']}>
          <div className={`${styles['swiper-button-prev']} ${styles['custom-prev']}`} ref={prevRef}>
            <img src="/icons/arrowLeftBlue2.svg" alt="" />
          </div>
          <div className={`${styles['swiper-button-next']} ${styles['custom-next']}`} ref={nextRef}>
            <img src="/icons/arrowRightBlue4.svg" alt="" />
          </div>
        </div>
      </div>
      <Swiper
        modules={[Navigation]}
        loop={false}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onBeforeInit={(swiper) => {
          if (typeof swiper.params.navigation !== 'boolean' && swiper.params.navigation) {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }
        }}
        spaceBetween={0}
        slidesPerView={1}
        className={styles.coinMoneySlide}
      >
        {data.map((item) => (
          <SwiperSlide key={item.id} className={styles.slideItem}>
            <div className={styles.itemImage}>
              <Image src={item.image} alt="" width={136} height={136} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CoinMoneySlide;
