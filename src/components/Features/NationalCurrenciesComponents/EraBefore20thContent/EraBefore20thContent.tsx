'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';

import CurrencyFeatures from '../CurrencyFeatures/CurrencyFeatures';

import { EraBefore } from './models';

import styles from './EraBefore20thContent.module.scss';

const EraBefore20thContent: React.FC<{ data: EraBefore[] }> = ({ data }) => {
  // seçilmiş coin, il və tab
  const [activeCoin, setActiveCoin] = useState<number>(data[0]?.id || 0);
  const [activeCategory, setActiveCategory] = useState<number>(data[0]?.categories[0]?.id || 0);

  const currentCoin = data.find((b) => b.id === activeCoin);
  const currentCategory = currentCoin?.categories.find((c) => c.id === activeCategory);

  return (
    data &&
    data.length > 0 && (
      <>
        {/* Coin seçimi */}
        <Swiper loop={false} spaceBetween={16} slidesPerView="auto" className={styles.headTabs}>
          {data.map((item) => (
            <SwiperSlide key={item.id} className={styles.slideItem}>
              <button
                className={`${styles.headTab} ${activeCoin === item.id ? styles.active : ''}`}
                type="button"
                onClick={() => {
                  setActiveCoin(item.id);
                  setActiveCategory(item.categories[0]?.id || 0);
                }}
              >
                <Image src={item.image} alt={item.title} />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>

        {currentCoin && (
          <>
            {/* İllər seçimi */}
            {currentCoin.categories.some((c) => !!c.title) && (
              <Swiper
                loop={false}
                spaceBetween={24}
                slidesPerView="auto"
                className={styles.categoryYears}
              >
                {currentCoin.categories.map((category) => (
                  <SwiperSlide key={category.id} className={styles.slideItem}>
                    <button
                      className={`${styles.year} ${
                        activeCategory === category.id ? styles.active : ''
                      }`}
                      type="button"
                      onClick={() => {
                        setActiveCategory(category.id);
                      }}
                    >
                      {category?.title ?? ''}
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>
            )}

            {/* Coin başlıq */}
            <h2 className={styles.nominalTitle}>{currentCoin.title}</h2>
            <h3 className={styles.nominalSubTitle}>{currentCoin.subTitle}</h3>

            {/* Content */}
            {currentCategory && currentCategory?.mainFeatures?.length > 0 && (
              <div className={styles.currencyFeatures}>
                {currentCategory.mainFeatures.map((feature, index) => (
                  <CurrencyFeatures key={index} features={feature} />
                ))}
              </div>
            )}
          </>
        )}
      </>
    )
  );
};

export default EraBefore20thContent;
