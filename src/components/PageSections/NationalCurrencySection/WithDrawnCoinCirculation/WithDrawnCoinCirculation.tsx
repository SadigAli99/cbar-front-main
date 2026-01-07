'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';

import CurrencyFeatures from '@/components/Features/NationalCurrenciesComponents/CurrencyFeatures/CurrencyFeatures';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import 'swiper/css';
import 'swiper/css/navigation';

import { WithDrawnBanknoteProps } from '../WithDrawnBanknoteCirculation/models';

import styles from './WithDrawnCoinCirculation.module.scss';

const WithDrawnCoinCirculation: React.FC<WithDrawnBanknoteProps> = ({
  data,
  breadCrumb,
  pageTitle,
  titleHome,
}) => {
  // seçilmiş coin, il və tab
  const [activeCoin, setActiveCoin] = useState<number>(data[0]?.id || 0);
  const [activeCategory, setActiveCategory] = useState<number>(data[0]?.categories[0]?.id || 0);

  const currentCoin = data.find((b) => b.id === activeCoin);
  const currentCategory = currentCoin?.categories.find((c) => c.id === activeCategory);
  const moneyModul = breadCrumb.find((item) => item.url === ROUTES.currencyCirculation);
  const subMenu = moneyModul?.children?.find(
    (item) => item.url === ROUTES.currencyWithDrawnCirculation,
  );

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
    <div className={`${styles['withDrawnCoin-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['withDrawnCoin-head']}>
        <h1 className={styles['title']}>{pageTitle}</h1>
        <Print />
      </div>

      {data && data.length > 0 && (
        <div className={`${styles['withDrawnCoin-main']} print-area`}>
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
                  <Image src={item.image} alt={item.title} width={56} height={56} />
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

              {/* Content */}
              {currentCategory && <CurrencyFeatures features={currentCategory.mainFeatures} />}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default WithDrawnCoinCirculation;
