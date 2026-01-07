'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Swiper, SwiperSlide } from 'swiper/react';

import BanknoteVideo from '@/components/Features/NationalCurrenciesComponents/BanknoteVideo/BanknoteVideo';
import CurrencyFeatures from '@/components/Features/NationalCurrenciesComponents/CurrencyFeatures/CurrencyFeatures';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import 'swiper/css';
import 'swiper/css/navigation';

import { CommemorativeBanknoteDetailProps } from './models';

import styles from './CommemorativeBanknoteDetail.module.scss';

const CommemorativeBanknoteDetail: React.FC<CommemorativeBanknoteDetailProps> = ({
  data,
  breadCrumb,
  titleBanknote,
  titleHome,
}) => {
  const [activeTab, setActiveTab] = useState<'orderDetail' | 'features' | 'video'>('orderDetail');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations();
  useEffect(() => {
    const slug = data.slug[locale as keyof typeof data.slug];
    if (!slug) return;

    const newPath = `/${locale}/national-currency/moneymarks/banknote/${slug}`;

    if (pathname !== newPath) {
      router.replace(newPath);
    }
  }, [locale, pathname, data.slug, router]);

  const moneyModul = breadCrumb.find((item) => item.url === ROUTES.currencyCirculation);
  const subMenu = moneyModul?.children?.find((item) => item.url === ROUTES.commemorativeCurrency);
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
      title: <Link href={ROUTES.commemorativeCurrencyPaper.list}>{titleBanknote}</Link>,
    },
    {
      title: data.title,
    },
  ];
  return (
    <div className={`${styles['banknoteDetail-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['banknoteDetail-head']}>
        <h1 className={styles['title']}>{data.title}</h1>
        <Print />
      </div>
      <div className={`${styles['banknoteDetail-main']} print-area`}>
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

          {activeTab === 'video' && data.video && (
            <BanknoteVideo
              videoData={data.video}
              imageData={data.mainFeatures.characteristicImage}
            />
          )}
        </>
      </div>
    </div>
  );
};

export default CommemorativeBanknoteDetail;
