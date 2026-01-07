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

import { WithDrawnBanknoteProps } from './models';

import styles from './WithDrawnBanknoteCirculation.module.scss';

const WithDrawnBanknoteCirculation: React.FC<WithDrawnBanknoteProps> = ({
  data,
  breadCrumb,
  pageTitle,
  titleHome,
}) => {
  // seçilmiş banknot, il və tab
  const [activeBanknote, setActiveBanknote] = useState<number>(data[0]?.id || 0);
  const [activeCategory, setActiveCategory] = useState<number>(data[0]?.categories[0]?.id || 0);

  const currentBanknote = data.find((b) => b.id === activeBanknote);
  const currentCategory = currentBanknote?.categories.find((c) => c.id === activeCategory);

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
    <div className={`${styles['withDrawnBanknote-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['withDrawnBanknote-head']}>
        <h1 className={styles['title']}>{pageTitle}</h1>
        <Print />
      </div>

      {data && data.length > 0 && (
        <div className={`${styles['withDrawnBanknote-main']} print-area`}>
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
              {currentBanknote.categories.some((c) => !!c.title) && (
                <Swiper
                  loop={false}
                  spaceBetween={24}
                  slidesPerView="auto"
                  className={styles.categoryYears}
                >
                  {currentBanknote.categories
                    .filter((category) => !!category?.title) // yalnız title olanlar
                    .map((category) => (
                      <SwiperSlide key={category.id} className={styles.slideItem}>
                        <button
                          className={`${styles.year} ${
                            activeCategory === category.id ? styles.active : ''
                          }`}
                          type="button"
                          onClick={() => setActiveCategory(category.id)}
                        >
                          {category.title}
                        </button>
                      </SwiperSlide>
                    ))}
                </Swiper>
              )}

              {/* Banknot başlıq */}
              <h2 className={styles.nominalTitle}>{currentBanknote.title}</h2>

              {/* Content */}
              {currentCategory && <CurrencyFeatures features={currentCategory.mainFeatures} />}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default WithDrawnBanknoteCirculation;
