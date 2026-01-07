'use client';
import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/navigation';

import { VolunteerItem } from '../VolunteerModal/models';
import VolunteerModal from '../VolunteerModal/VolunteerModal';

import styles from './Volunteers.module.scss';

const Volunteers: React.FC<{ data: VolunteerItem[] }> = ({ data }) => {
  const [selectedVolunteer, setSelectedVolunteer] = useState<VolunteerItem | null>(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <>
      <div className={styles['volunteers']}>
        <div className={styles['swiper-buttons']}>
          <div className={`${styles['swiper-button-prev']} ${styles['custom-prev']}`} ref={prevRef}>
            <img src="/icons/arrowLeftBlue2.svg" alt="" />
          </div>
          <div className={`${styles['swiper-button-next']} ${styles['custom-next']}`} ref={nextRef}>
            <img src="/icons/arrowRightBlue4.svg" alt="" />
          </div>
        </div>
        <Swiper
          modules={[Navigation, Autoplay]}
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
          loop
          autoplay={{ delay: 3000 }}
          speed={1800}
          spaceBetween={24}
          slidesPerView="auto"
          className={styles['volunteers-slide']}
        >
          {data.map((slide) => (
            <SwiperSlide key={slide.id} className={styles['slideItem']}>
              <button
                className={styles['volunteerItem']}
                type="button"
                onClick={() => setSelectedVolunteer(slide)}
              >
                <Image src={slide.image} alt="" width={288} height={288} />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {selectedVolunteer && (
        <VolunteerModal
          volunterItem={selectedVolunteer}
          onClose={() => setSelectedVolunteer(null)}
        />
      )}
    </>
  );
};

export default Volunteers;
