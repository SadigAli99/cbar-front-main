'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Swiper, SwiperSlide } from 'swiper/react';

import Articles from '@/components/Features/NakhchivanComponents/Articles/Articles';
import Bulletin from '@/components/Features/NakhchivanComponents/Bulletin/Bulletin';
import NakhcivanContact from '@/components/Features/NakhchivanComponents/NakhcivanContact/NakhcivanContact';
import Publications from '@/components/Features/NakhchivanComponents/Publications/Publications';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';

import 'swiper/css';

import { NakhcivanProps } from './models';

import styles from './Nakhchivan.module.scss';

const Nakhchivan: React.FC<NakhcivanProps> = ({ data, pageTitle, titleHome }) => {
  const t = useTranslations();
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: pageTitle,
    },
  ];

  type TabKey = 'bulletin' | 'publications' | 'haydaraliyev' | 'events' | 'contactus';
  const [activeTab, setActiveTab] = useState<TabKey>('bulletin');

  const TABS: { key: TabKey; label: string }[] = [
    { key: 'bulletin', label: t('statistical_bulletin') },
    { key: 'publications', label: t('publications') },
    { key: 'haydaraliyev', label: t('heydar_aliyev_100years') },
    { key: 'events', label: t('events') },
    { key: 'contactus', label: t('contact_us') },
  ];

  return (
    <div className={`${styles['nakhchivan-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['nakhchivan-head']}>
        <h1 className={styles.title}>{pageTitle}</h1>
        <Print />
      </div>
      <div className={`${styles.nakhchivanMain} print-area`}>
        <div className={styles.nakhchivanDesktopTabs}>
          <Swiper
            loop={false}
            breakpoints={{
              0: { spaceBetween: 16 },
              768: { spaceBetween: 24 },
            }}
            slidesPerView="auto"
            className={styles.tabsSlide}
          >
            {TABS.map((item) => (
              <SwiperSlide key={item.key} className={styles.slideItem}>
                <button
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  className={`${styles.tabItem} ${activeTab === item.key ? styles.active : ''}`}
                >
                  {item.label}
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {activeTab === 'bulletin' && <Bulletin bulletinData={data.bulletin.data} />}
        {activeTab === 'publications' && <Publications publicationData={data.publications.data} />}
        {activeTab === 'haydaraliyev' && <Articles articles={data.haydaraliyev.data} />}
        {activeTab === 'events' && <Articles articles={data.events.data} />}
        {activeTab === 'contactus' && <NakhcivanContact contactData={data.contactus.data} />}
      </div>
    </div>
  );
};

export default Nakhchivan;
