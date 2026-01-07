'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { aboutBg } from '@/assets/mockdata/images';

import 'swiper/css';
import 'swiper/css/navigation';

import AboutSlideItem from '../AboutSlideItem/AboutSlideItem';

import { AboutSlideProps } from './models';

import styles from './AboutSlide.module.scss';

const AboutSlide: React.FC<AboutSlideProps> = ({ slideData, title }) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <div className={`${styles['about-slide']} print-area`}>
      <div className={styles.gradientDecoration}></div>
      <Image src={aboutBg} alt="" className={styles['slideBg']} />
      <div className={`${styles['about-slide-inner']} p-lr`}>
        <div className={styles['about-slid-left']}>
          <h2>{title}</h2>
          <div className={styles['swiper-buttons']}>
            <button
              type="button"
              aria-label="Previous slide"
              className={`${styles['swiper-button-prev']} ${styles['custom-prev']}`}
              ref={prevRef}
            >
              <img src="/icons/arrowLeftBlue2.svg" alt="" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              className={`${styles['swiper-button-next']} ${styles['custom-next']}`}
              ref={nextRef}
            >
              <img src="/icons/arrowRightBlue4.svg" alt="" />
            </button>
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
          slidesPerView="auto"
          className={styles.aboutSwiper}
        >
          {slideData.map((item) => (
            <SwiperSlide key={item.id} className={styles.slideItem}>
              <AboutSlideItem slideItemData={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default AboutSlide;
