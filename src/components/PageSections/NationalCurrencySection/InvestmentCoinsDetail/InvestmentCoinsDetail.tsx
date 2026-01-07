'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Swiper, SwiperSlide } from 'swiper/react';

import CurrencyFeatures from '@/components/Features/NationalCurrenciesComponents/CurrencyFeatures/CurrencyFeatures';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import 'swiper/css';
import 'swiper/css/navigation';

import { InvestmentCoinDetailProps } from './models';

import styles from './InvestmentCoinsDetail.module.scss';

const InvestmentCoinsDetail: React.FC<InvestmentCoinDetailProps> = ({
  data,
  breadCrumb,
  titleCoin,
  titleHome,
}) => {
  const [activeTab, setActiveTab] = useState<'orderDetail' | 'features'>('orderDetail');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations();
  useEffect(() => {
    const slug = data.slug[locale as keyof typeof data.slug];
    if (!slug) return;

    const newPath = `/${locale}/national-currency/investment-coins/coins/${slug}`;

    if (pathname !== newPath) {
      router.replace(newPath);
    }
  }, [locale, pathname, data.slug, router]);

  const moneyModul = breadCrumb.find((item) => item.url === ROUTES.currencyCirculation);
  const subMenu = moneyModul?.children?.find((item) => item.url === ROUTES.investmentCoins);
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
      title: <Link href={ROUTES.investmentCoinsInner.list}>{titleCoin}</Link>,
    },
    {
      title: data.title,
    },
  ];
  return (
    <div className={`${styles['investmentCoinsDetail-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['investmentCoinsDetail-head']}>
        <h1 className={styles['title']}>{data.title}</h1>
        <Print />
      </div>
      <div className={`${styles['investmentCoinsDetail-main']} print-area`}>
        <Swiper loop={false} spaceBetween={16} slidesPerView="auto" className={styles.nominalTabs}>
          <SwiperSlide className={styles.slideItem}>
            <button
              className={`${styles.nominalTab} ${activeTab === 'orderDetail' ? styles.active : ''}`}
              type="button"
              onClick={() => setActiveTab('orderDetail')}
            >
              {t('order_details')}
            </button>
          </SwiperSlide>
          <SwiperSlide className={styles.slideItem}>
            <button
              className={`${styles.nominalTab} ${activeTab === 'features' ? styles.active : ''}`}
              type="button"
              onClick={() => setActiveTab('features')}
            >
              {t('main_features')}
            </button>
          </SwiperSlide>
        </Swiper>

        <>
          {activeTab === 'orderDetail' && (
            <div className={styles.orderdetail}>
              <CurrencyFeatures features={data.orderDetail} />
              {data.inStock ? (
                <a
                  href="https://coin.e-cbar.az/home"
                  className={`${styles.buyNow} ${data.inStock ? styles.deactive : ''}`}
                >
                  {t('get_it_now')}
                  <img src="/icons/busket.svg" alt="" />
                </a>
              ) : (
                <p className={styles.emptyStock}>{t('out_of_stock')}</p>
              )}
            </div>
          )}
          {activeTab === 'features' && <CurrencyFeatures features={data.mainFeatures} />}
        </>
      </div>
    </div>
  );
};

export default InvestmentCoinsDetail;
