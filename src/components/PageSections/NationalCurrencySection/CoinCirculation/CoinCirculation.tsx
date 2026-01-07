'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';

import CoinCharacteristic from '@/components/Features/NationalCurrenciesComponents/CoinCharacteristic/CoinCharacteristic';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import 'swiper/css';

import { CoinCirculationProps } from './models';

import styles from './CoinCirculation.module.scss';

const CoinCirculation: React.FC<CoinCirculationProps> = ({
  data,
  breadCrumb,
  pageTitle,
  titleHome,
}) => {
  const [activeCoin, setActiveCoin] = useState<number>(data[0]?.id || 0);
  const [activeCategory, setActiveCategory] = useState<number>(data[0]?.categories[0]?.id || 0);
  const currentCoin = data.find((b) => b.id === activeCoin);
  const currentCategory = currentCoin?.categories.find((c) => c.id === activeCategory);

  const moneyModul = breadCrumb.find((item) => item.url === ROUTES.currencyCirculation);
  const subMenu = moneyModul?.children?.find((item) => item.url === ROUTES.currencyCirculation);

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
    <div className={`${styles['coinCirculation-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['coinCirculation-head']}>
        <h1 className={styles['title']}>{pageTitle}</h1>
        <Print />
      </div>

      {data && data.length > 0 && (
        <div className={`${styles['coinCirculation-main']} print-area`}>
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
                  <Image src={item.image} alt={item.title} width={56} height={56} />
                </button>
              </SwiperSlide>
            ))}
          </Swiper>

          {currentCoin && (
            <>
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

              <h2 className={styles.nominalTitle}>{currentCoin.title}</h2>
              {currentCategory && (
                <>
                  <div
                    className={styles.categoryDescription}
                    dangerouslySetInnerHTML={{ __html: currentCategory.description }}
                  />
                  <CoinCharacteristic characteristic={currentCategory.mainFeatures} />
                </>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default CoinCirculation;
