'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Swiper, SwiperSlide } from 'swiper/react';

import { HomeNewsProps } from '@/components/PageSections/Home/models';
import { ROUTES } from '@/lib/routes';

import 'swiper/css';

import AnnounceSection from '../AnnounceSection/AnnounceSection';
import FocusedSection from '../FocusedSection/FocusedSection';
import InterviewSection from '../InterviewSection/InterviewSection';
import NewsSection from '../NewsSection/NewsSection';

import styles from './NewsAnnounce.module.scss';

interface Tab {
  id: number;
  tabTitle: string;
  link: string;
}

const NewsAnnounce: React.FC<{ newsAnnounceData: HomeNewsProps }> = ({ newsAnnounceData }) => {
  const t = useTranslations();

  const tabList: Tab[] = [
    { id: 1, tabTitle: t('focus'), link: ROUTES.news.list },
    { id: 2, tabTitle: t('news'), link: ROUTES.news.list },
    { id: 3, tabTitle: t('announcements'), link: ROUTES.announcements.list },
    { id: 4, tabTitle: t('interviews_speeches'), link: ROUTES.mediaInterviewsSpeech },
  ];
  const [activeTab, setActiveTab] = useState<number>(tabList[0].id);

  const currentTab = tabList.find((t) => t.id === activeTab);

  return (
    <div className={`${styles['home-announcement-container']} p-lr`}>
      <div className={styles['home-announce-head']}>
        <div className={styles['home-announce-tabs']}>
          <Swiper
            loop={false}
            speed={1200}
            slidesPerView="auto"
            spaceBetween={55}
            className={styles['newsTabsSlide']}
          >
            {tabList.map((tabItem) => (
              <SwiperSlide key={tabItem.id} className={styles['slideItem']}>
                <button
                  className={`${styles['tabBtn']} ${activeTab === tabItem.id ? styles['active'] : ''}`}
                  onClick={() => setActiveTab(tabItem.id)}
                >
                  {tabItem.tabTitle}
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <Link href={currentTab?.link || '/'} className={styles['more']}>
          {t('more')}
          <img src="/icons/arrowRightBlue3.svg" alt="" />
        </Link>
      </div>

      <div className={styles['home-announcements']}>
        {activeTab === 1 && (
          <FocusedSection focused={newsAnnounceData.focused} otherNews={newsAnnounceData.news} />
        )}
        {activeTab === 2 && <NewsSection data={newsAnnounceData.news} />}
        {activeTab === 3 && <AnnounceSection data={newsAnnounceData.advertisement} />}
        {activeTab === 4 && <InterviewSection data={newsAnnounceData.interviews} />}
      </div>

      <Link href={currentTab?.link || '/'} className={styles['mobile-more']}>
        Daha çox
        <img src="/icons/arrowRightWhite.svg" alt="" />
      </Link>
    </div>
  );
};

export default NewsAnnounce;
