'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { EffectFade, FreeMode, Thumbs } from 'swiper/modules';
import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/thumbs';
import 'swiper/css/effect-fade';

import { ProtectItemInterface } from './models';

import styles from './ProtectItemAccordion.module.scss';

const ProtectItemAccordion: React.FC<{ protectItems: ProtectItemInterface[] }> = ({
  protectItems,
}) => {
  const [openId, setOpenId] = useState<number | null>(null);
  const [thumbs, setThumbs] = useState<SwiperClass | null>(null); // ✅ yalnız 1 dənə state
  const thumbsSwiper = thumbs && !thumbs.destroyed ? thumbs : null;

  const toggleAccordion = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={styles.protectItemsList}>
      {protectItems.map((protectItem) => (
        <div
          className={`${styles.protectItem} ${openId === protectItem.id ? styles.active : ''}`}
          key={protectItem.id}
        >
          <button
            className={styles.protectItemBtn}
            type="button"
            onClick={() => toggleAccordion(protectItem.id)}
          >
            <span>{protectItem.title}</span>
            {openId === protectItem.id ? (
              <img src="/icons/minusBlue.svg" alt="" />
            ) : (
              <img src="/icons/plusBlack.svg" alt="" />
            )}
          </button>

          {openId === protectItem.id && (
            <div className={styles['protectItem-body']}>
              <div
                className={styles.protectItemDescription}
                dangerouslySetInnerHTML={{ __html: protectItem.description }}
              />
              <div className={styles.protectItemImages}>
                {/* Main Swiper */}
                <Swiper
                  loop={false}
                  modules={[EffectFade, Thumbs]}
                  spaceBetween={0}
                  slidesPerView={1}
                  effect="fade"
                  fadeEffect={{ crossFade: true }}
                  thumbs={{ swiper: thumbsSwiper }}
                  className={styles.mainImages}
                >
                  {protectItem.images.map((image) => (
                    <SwiperSlide className={styles.slideItem} key={image.id}>
                      <Image src={image.image} alt="" width={100} height={100} />
                    </SwiperSlide>
                  ))}
                </Swiper>

                {/* Thumb Swiper */}
                <Swiper
                  modules={[FreeMode, Thumbs]}
                  spaceBetween={4}
                  direction="vertical"
                  slidesPerView="auto"
                  loop={false}
                  freeMode
                  watchSlidesProgress
                  onSwiper={setThumbs}
                  className={styles.thumbImages}
                >
                  {protectItem.images.map((image) => (
                    <SwiperSlide className={styles.slideItem} key={image.id}>
                      <Image src={image.image} alt="" width={32} height={32} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ProtectItemAccordion;
