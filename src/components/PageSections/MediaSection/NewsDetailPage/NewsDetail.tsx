'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import 'swiper/css';
import 'swiper/css/pagination';

import { NewsDetailProps } from './models';

// Fancybox CSS mütləq!
import '@fancyapps/ui/dist/fancybox/fancybox.css';
import styles from './NewsDetail.module.scss';

const NewsDetail: React.FC<NewsDetailProps> = ({
  detailData,
  breadCrumb,
  titleHome,
  titleNews,
}) => {
  const pagination = {
    clickable: true,
    renderBullet: (index: number, className: string) =>
      `<span class="${className}">${index + 1}</span>`,
  };

  // Minimal Fancybox tipi
  type FancyboxAPI = {
    bind: (
      rootOrSelector: HTMLElement | string,
      selectorOrOptions?: unknown,
      optionsMaybe?: unknown,
    ) => void;
    unbind: (rootOrSelector?: HTMLElement | string) => void;
    destroy: () => void;
  };

  const containerRef = useRef<HTMLDivElement>(null);
  const fancyboxRef = useRef<FancyboxAPI | null>(null);

  useEffect(() => {
    let isMounted = true;

    void (async () => {
      const mod = await import('@fancyapps/ui');
      if (!isMounted || !containerRef.current) return;

      const Fancybox = (mod as { Fancybox: FancyboxAPI }).Fancybox;
      fancyboxRef.current = Fancybox;

      Fancybox.bind(containerRef.current, '[data-fancybox]', {
        dragToClose: true,
      });
    })();

    return () => {
      isMounted = false;
      if (fancyboxRef.current) {
        // Event-ləri təmizlə
        if (containerRef.current) fancyboxRef.current.unbind(containerRef.current);
        fancyboxRef.current.destroy();
        fancyboxRef.current = null;
      }
    };
  }, []);

  const hasImages = detailData.images && detailData.images.length > 0;
  const galleryGroup = 'news-gallery';

  const mediaModul = breadCrumb.find((item) => item.url === ROUTES.media);
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: mediaModul?.url ? (
        <Link href={mediaModul.url}>{mediaModul.title}</Link>
      ) : (
        mediaModul?.title
      ),
      menu: mediaModul?.children
        ? {
            items: mediaModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: <Link href={ROUTES.news.list}>{titleNews}</Link>,
    },
    {
      title: detailData.title,
    },
  ];

  return (
    <div className={`${styles['newsDetail-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['newsDetail-head']}>
        <Print />
      </div>
      <div className={`${styles.newsDetailMain} print-area`}>
        {hasImages && (
          // Top şəkil — Next/Image üçün ölçü veririk
          <Image
            src={detailData.images[0].image}
            alt="News image"
            className={styles.topImage}
            width={100}
            height={740}
          />
        )}

        <p className={styles.date}>{detailData.date}</p>
        <h1 className={styles.newsDetailTitle}>{detailData.title}</h1>
        <div
          className={styles.content}
          dangerouslySetInnerHTML={{ __html: detailData.description }}
        />
        {hasImages && (
          <div ref={containerRef}>
            <Swiper
              modules={[Pagination]}
              loop
              speed={1800}
              pagination={pagination}
              spaceBetween={24}
              slidesPerView="auto"
              className={styles['detailDataImages-slide']}
            >
              {detailData.images.map((slide) => {
                return (
                  <SwiperSlide key={slide.id} className={styles.slideItem}>
                    <a href={slide.image} data-fancybox={galleryGroup}>
                      <Image src={slide.image} alt="News image" width={100} height={740} />
                    </a>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsDetail;
