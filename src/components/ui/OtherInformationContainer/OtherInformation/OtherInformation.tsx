'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/navigation';

import { OtherInfoItem } from '../OtherInformationItem/models';
import OtherInformationItem from '../OtherInformationItem/OtherInformationItem';

import './SwiperOverrides.scss';
import styles from './OtherInformation.module.scss';

const OtherInformation: React.FC<{ data: OtherInfoItem[] }> = ({ data }) => {
  const t = useTranslations();
  return (
    <div className={`${styles['otherInformation-container']} p-lr`}>
      <h2>{t('other_information')}</h2>
      {data && data.length > 0 && (
        <Swiper
          modules={[Navigation, Autoplay]}
          loop={false}
          autoplay={{ delay: 3000 }}
          speed={1800}
          navigation
          spaceBetween={24}
          slidesPerView="auto"
          className={styles['otherInformation-slide']}
        >
          {data.map((slide) => (
            <SwiperSlide key={slide.id} className={styles.slideItem}>
              <OtherInformationItem data={slide} />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  );
};

export default OtherInformation;
