'use client';

import React, { useEffect, useRef } from 'react';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/autoplay';

import HomeVideoCard from '../HomeVideoCard/HomeVideoCard';
import { VideoItemInterface } from '../HomeVideoCard/models';

import '@fancyapps/ui/dist/fancybox/fancybox.css';
import styles from './HomeVideos.module.scss';

// Fancybox tipi
type FancyboxAPI = {
  bind: (target: HTMLElement | string, selectorOrOptions?: unknown, optionsMaybe?: unknown) => void;
  destroy: () => void;
};

const HomeVideos: React.FC<{ data: VideoItemInterface[] }> = ({ data }) => {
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
      fancyboxRef.current?.destroy();
      fancyboxRef.current = null;
    };
  }, []);

  return (
    <div ref={containerRef}>
      <Swiper
        modules={[Autoplay]}
        loop
        className={styles.videoSlide}
        slidesPerView="auto"
        spaceBetween={24}
      >
        {data.map((videoItem) => (
          <SwiperSlide key={videoItem.id} className={styles['swiper-slide']}>
            <HomeVideoCard data={videoItem} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HomeVideos;
