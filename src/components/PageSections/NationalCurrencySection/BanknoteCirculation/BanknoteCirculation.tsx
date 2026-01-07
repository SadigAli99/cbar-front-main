'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Swiper, SwiperSlide } from 'swiper/react';

import BanknoteVideo from '@/components/Features/NationalCurrenciesComponents/BanknoteVideo/BanknoteVideo';
import CurrencyFeatures from '@/components/Features/NationalCurrenciesComponents/CurrencyFeatures/CurrencyFeatures';
import ProtectedElements from '@/components/Features/NationalCurrenciesComponents/ProtectedElements/ProtectedElements';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import 'swiper/css';
import 'swiper/css/navigation';

import { BanknoteCirculationProps } from './models';

import styles from './BanknoteCirculation.module.scss';

const BanknoteCirculation: React.FC<BanknoteCirculationProps> = ({
  data,
  breadCrumb,
  pageTitle,
  titleHome,
}) => {
  // seçilmiş banknot, il və tab
  const [activeBanknote, setActiveBanknote] = useState<number>(data[0]?.id || 0);
  const [activeCategory, setActiveCategory] = useState<number>(data[0]?.categories[0]?.id || 0);
  const [activeTab, setActiveTab] = useState<'features' | 'protection' | 'video'>('features');

  const currentBanknote = data.find((b) => b.id === activeBanknote);
  const currentCategory = currentBanknote?.categories.find((c) => c.id === activeCategory);

  const moneyModul = breadCrumb.find((item) => item.url === ROUTES.currencyCirculation);
  const subMenu = moneyModul?.children?.find((item) => item.url === ROUTES.currencyCirculation);
  const t = useTranslations();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: moneyModul?.url ? (
        <Link href={moneyModul.url}>{moneyModul.title}</Link>
      ) : (
        moneyModul?.title
      ),
      menu: moneyModul?.children
        ? {
            items: moneyModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: subMenu?.url ? <Link href={subMenu.url}>{subMenu.title}</Link> : subMenu?.title,
      menu: subMenu?.children
        ? {
            items: subMenu.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: pageTitle,
    },
  ];

  return (
    <div className={`${styles['banknoteCirculation-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['banknoteCirculation-head']}>
        <h1 className={styles['title']}>{pageTitle}</h1>
        <Print />
      </div>

      {data && data.length > 0 && (
        <div className={`${styles['banknoteCirculation-main']} print-area`}>
          {/* Banknot seçimi */}
          <Swiper loop={false} spaceBetween={16} slidesPerView="auto" className={styles.headTabs}>
            {data.map((item) => (
              <SwiperSlide key={item.id} className={styles.slideItem}>
                <button
                  className={`${styles.headTab} ${activeBanknote === item.id ? styles.active : ''}`}
                  type="button"
                  onClick={() => {
                    setActiveBanknote(item.id);
                    setActiveCategory(item.categories[0]?.id || 0);
                    setActiveTab('features');
                  }}
                >
                  <Image src={item.image} alt={item.title} width={75} height={40} />
                </button>
              </SwiperSlide>
            ))}
          </Swiper>

          {currentBanknote && (
            <>
              {/* İllər seçimi */}
              <Swiper
                loop={false}
                spaceBetween={24}
                slidesPerView="auto"
                className={styles.categoryYears}
              >
                {currentBanknote.categories.map((category) => (
                  <SwiperSlide key={category.id} className={styles.slideItem}>
                    <button
                      className={`${styles.year} ${
                        activeCategory === category.id ? styles.active : ''
                      }`}
                      type="button"
                      onClick={() => {
                        setActiveCategory(category.id);
                        setActiveTab('features');
                      }}
                    >
                      {category?.title ?? ''}
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Banknot başlıq */}
              <h2 className={styles.nominalTitle}>{currentBanknote.title}</h2>

              {/* Tablar */}
              <Swiper
                loop={false}
                spaceBetween={16}
                slidesPerView="auto"
                className={styles.nominalTabs}
              >
                <SwiperSlide className={styles.slideItem}>
                  <button
                    className={`${styles.nominalTab} ${
                      activeTab === 'features' ? styles.active : ''
                    }`}
                    type="button"
                    onClick={() => setActiveTab('features')}
                  >
                    {t('main_features')}
                  </button>
                </SwiperSlide>
                <SwiperSlide className={styles.slideItem}>
                  <button
                    className={`${styles.nominalTab} ${
                      activeTab === 'protection' ? styles.active : ''
                    }`}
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

              {/* Content */}
              {currentCategory && (
                <>
                  {activeTab === 'features' && (
                    <CurrencyFeatures features={currentCategory.mainFeatures} />
                  )}

                  {activeTab === 'protection' && currentCategory.protectionElements && (
                    <ProtectedElements protections={currentCategory.protectionElements} />
                  )}

                  {activeTab === 'video' && currentCategory.video && (
                    <BanknoteVideo
                      videoData={currentCategory.video}
                      imageData={currentCategory.mainFeatures.characteristicImage}
                    />
                  )}
                </>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default BanknoteCirculation;
