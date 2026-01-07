'use client';
import React, { useRef } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';

import { PaperMoneySlideInterface } from './models';

import styles from './PaperMoneySlide.module.scss';

const PaperMoneySlide: React.FC<{ data: PaperMoneySlideInterface[] }> = ({ data }) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const t = useTranslations();
  return (
    <div className={styles.paperMoneySlideContainer}>
      <div className={styles.paperMoneySlideHead}>
        <h2 className={styles.headTitle}>{t('banknotes')}</h2>
        <div className={styles['swiper-buttons']}>
          <div className={`${styles['swiper-button-prev']} ${styles['custom-prev']}`} ref={prevRef}>
            <img src="/icons/arrowLeftBlue2.svg" alt="" />
          </div>
          <div className={`${styles['swiper-button-next']} ${styles['custom-next']}`} ref={nextRef}>
            <img src="/icons/arrowRightBlue4.svg" alt="" />
          </div>
        </div>
      </div>
      <div className={styles.paperMoneySlide}>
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
        >
          {data.map((item) => (
            <SwiperSlide key={item.id} className={styles.slideItem}>
              <div className={styles.itemImage}>
                <Image src={item.image} alt="" width={264} height={160} />
              </div>
              <div className={styles.itemBody}>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <h4 className={styles.itemReleaseDate}>{`(${item.releaseDate})`}</h4>
                <h5 className={styles.itemTopic}>{item.topic}</h5>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default PaperMoneySlide;
