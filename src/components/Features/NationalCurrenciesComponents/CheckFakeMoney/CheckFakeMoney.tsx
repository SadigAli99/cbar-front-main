'use client';
import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Swiper, SwiperSlide } from 'swiper/react';

import { checkCurrency } from '@/assets/mockdata/nationalBankNotesData';

import 'swiper/css';
import 'swiper/css/navigation';

import BanknoteVideo from '../BanknoteVideo/BanknoteVideo';
import CurrencyFeatures from '../CurrencyFeatures/CurrencyFeatures';
import ProtectedElements from '../ProtectedElements/ProtectedElements';

import { CheckCurrencyInterface } from './models';

import styles from './CheckFakeMoney.module.scss';

const CheckFakeMoney = () => {
  const [activeTab, setActiveTab] = useState<'features' | 'protection' | 'video'>('features');
  const data: CheckCurrencyInterface = checkCurrency;
  const t = useTranslations();
  return (
    <div className={styles.checkFakeMoneyContainer}>
      <h2 className={styles.sectionTitle}>{t('identify_counterfeit_currency')}</h2>
      <div className={styles.filter}>
        <input type="text" placeholder={t('nominal')} />
        <input type="text" placeholder={t('year_issue')} />
        <button className={styles.filterBtn} type="button">
          {t('search')}
        </button>
      </div>
      <div className={styles.filterResult}>
        <h3 className={styles.nominalTitle}>{data.title}</h3>

        <Swiper loop={false} spaceBetween={16} slidesPerView="auto" className={styles.nominalTabs}>
          <SwiperSlide className={styles.slideItem}>
            <button
              className={`${styles.nominalTab} ${activeTab === 'features' ? styles.active : ''}`}
              type="button"
              onClick={() => setActiveTab('features')}
            >
              {t('main_features')}
            </button>
          </SwiperSlide>
          <SwiperSlide className={styles.slideItem}>
            <button
              className={`${styles.nominalTab} ${activeTab === 'protection' ? styles.active : ''}`}
              type="button"
              onClick={() => setActiveTab('protection')}
            >
              {t('protection_elements')}
            </button>
          </SwiperSlide>
          <SwiperSlide className={styles.slideItem}>
            <button
              className={`${styles.nominalTab} ${activeTab === 'video' ? styles.active : ''}`}
              type="button"
              onClick={() => setActiveTab('video')}
            >
              {t('video')}
            </button>
          </SwiperSlide>
        </Swiper>

        {activeTab === 'features' && <CurrencyFeatures features={data.mainFeatures} />}

        {activeTab === 'protection' && data.protectionElements && (
          <ProtectedElements protections={data.protectionElements} />
        )}

        {activeTab === 'video' && data.video && (
          <BanknoteVideo videoData={data.video} imageData={data.mainFeatures.characteristicImage} />
        )}
      </div>
    </div>
  );
};

export default CheckFakeMoney;
